// The checkout the site reads. A link in the repository arrives as a plain file, so a post cannot point at the service's own files. It only ever fetches a public repository, so the service holds no GitHub credential:
// who may write is decided by GitHub, not here.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const git = (args, cwd) => run('git', ['-c', 'credential.helper=', '-c', 'core.hooksPath=/dev/null', '-c', 'core.symlinks=false', ...args], {
  cwd, timeout: 120_000, maxBuffer: 16 * 1024 * 1024,
  env: { PATH: process.env.PATH, HOME: '/nonexistent', GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' },
});

export class Source {
  constructor({ repo, url = `https://github.com/${repo}.git`, branch, data, local }) {
    Object.assign(this, { url, branch, data, local });
    this.root = local || join(data, 'repo');
  }

  /** The commit the checkout is at; null when every read should look again. */
  async head() { return this.local ? null : (await git(['rev-parse', 'HEAD'], this.root)).stdout.trim(); }

  /** Bring the checkout to the branch's newest commit. A checkout that cannot move is replaced by a new one. */
  async update() {
    if (this.local) return;
    if (existsSync(join(this.root, '.git'))) {
      await git(['fetch', '--quiet', 'origin', this.branch], this.root);
      try { await git(['reset', '--quiet', '--hard', 'FETCH_HEAD'], this.root); return; } catch { /* a lock or damage left by a power loss */ }
    }
    const fresh = join(this.data, 'repo.new');
    await mkdir(this.data, { recursive: true });
    await rm(fresh, { recursive: true, force: true });
    await git(['clone', '--quiet', '--single-branch', '--branch', this.branch, this.url, fresh], this.data);
    await rm(this.root, { recursive: true, force: true });
    await rename(fresh, this.root);
  }
}
