// The checkout the site reads. It only ever fetches a public repository, so the service holds no GitHub credential:
// who may write is decided by GitHub, not here.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const git = (args, cwd) => run('git', ['-c', 'credential.helper=', '-c', 'core.hooksPath=/dev/null', ...args], {
  cwd, timeout: 120_000, maxBuffer: 16 * 1024 * 1024,
  env: { PATH: process.env.PATH, HOME: '/nonexistent', GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' },
});

export class Source {
  constructor({ repo, branch, data, local }) {
    Object.assign(this, { url: `https://github.com/${repo}.git`, branch, data, local });
    this.root = local || join(data, 'repo');
  }

  /** Bring the checkout to the branch's newest commit. True when it changed. */
  async update() {
    if (this.local) return true;
    if (!existsSync(join(this.root, '.git'))) {
      const fresh = join(this.data, 'repo.new');
      await mkdir(this.data, { recursive: true });
      await rm(fresh, { recursive: true, force: true });
      await git(['clone', '--quiet', '--single-branch', '--branch', this.branch, this.url, fresh], this.data);
      await rename(fresh, this.root);
      return true;
    }
    const before = (await git(['rev-parse', 'HEAD'], this.root)).stdout;
    await git(['fetch', '--quiet', 'origin', this.branch], this.root);
    await git(['reset', '--quiet', '--hard', 'FETCH_HEAD'], this.root);
    return before !== (await git(['rev-parse', 'HEAD'], this.root)).stdout;
  }
}
