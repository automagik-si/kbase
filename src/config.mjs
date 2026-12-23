// Settings come from the environment; secrets only from files, as Arca delivers them (/run/arca-secrets/<NAME>).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const env = process.env;
const secret = (name) => {
  try { return readFileSync(join(env.KBASE_SECRETS || '/run/arca-secrets', name), 'utf8').trim() || null; } catch { return null; }
};
const number = (name, fallback) => {
  const value = Number(env[name] ?? fallback);
  if (!Number.isFinite(value) || value < 0) throw new Error(`${name} must be a number`);
  return value;
};

export const config = {
  port: number('PORT', 8080),
  origin: env.KBASE_ORIGIN || 'https://docs.automagik.si',
  repo: env.KBASE_REPO || 'automagik-si/kbase',
  branch: env.KBASE_BRANCH || 'dev',
  data: env.KBASE_DATA || '/data',
  local: env.KBASE_LOCAL || null, // read this checkout and never fetch: for writing on your own machine
  every: number('KBASE_EVERY', 60) * 1000,
  llm: { base: env.LLM_BASE_URL || 'https://llm.automagik.si/v1', model: env.LLM_MODEL || 'alex', key: secret('LLM_API_KEY') },
  asksPerHour: number('KBASE_ASKS_PER_HOUR', 20),
  asksPerDay: number('KBASE_ASKS_PER_DAY', 1500),
};
