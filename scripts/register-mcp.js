import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const temporary = /ECONNRESET|ETIMEDOUT|EAI_AGAIN|connection reset|deadline exceeded|i\/o timeout|temporary failure in name resolution|(?:status(?: code)?[: ]+|HTTP\S* )(?:408|429|5\d\d)\b/i;
const propagation = /NPM package .*exists, but version .*was not found \(status: 404\)/;

async function lookup(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    .catch(error => {
      if (error.name === 'TimeoutError' || temporary.test(error.cause?.code)) {
        throw new Error((error.cause?.code || 'ETIMEDOUT') + ' for ' + url, { cause: error });
      }
      throw error;
    });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(url + ' returned status ' + response.status);
  return response.json();
}

function run(args, cwd) {
  try {
    const output = execFileSync(resolve('mcp-publisher'), args, { cwd, timeout: 60000, encoding: 'utf8' });
    process.stdout.write(output);
  } catch (error) {
    throw new Error([error.code, error.stdout, error.stderr].filter(Boolean).join('\n') || error.message);
  }
}

export async function register(server, cwd, {
  get = lookup, invoke = run, wait = sleep, now = Date.now,
} = {}) {
  const { identifier, version } = server.packages[0];
  const mcp = 'https://registry.modelcontextprotocol.io/v0.1/servers/' +
    encodeURIComponent(server.name) + '/versions/' + encodeURIComponent(server.version);
  const npm = 'https://registry.npmjs.org/' + identifier + '/' + encodeURIComponent(version);

  // Give npm and the registry's own cache separate 15-minute windows.
  let ready = false;
  let deadline = now() + 900000;
  let delay = 15000;
  while (true) {
    try {
      const existing = await get(mcp);
      if (existing) {
        if (existing.server?.name !== server.name || existing.server.version !== server.version) {
          throw new Error('Unexpected MCP registry response for ' + mcp);
        }
        console.log(server.name, server.version, 'already registered');
        return;
      }
      if (!ready) {
        const metadata = await get(npm);
        if (metadata) {
          if (metadata.name !== identifier || metadata.version !== version) {
            throw new Error('Unexpected npm metadata for ' + npm);
          }
          ready = true;
          deadline = now() + 900000;
        }
      }
      if (ready) {
        invoke(['login', 'github-oidc'], cwd);
        invoke(['publish'], cwd);
        return;
      }
      console.log('Waiting for', npm);
    } catch (error) {
      if (!temporary.test(error.message) && !propagation.test(error.message)) throw error;
      console.warn(error.message);
    }
    const remaining = deadline - now();
    if (remaining <= 0) throw new Error('Timed out waiting for ' + (ready ? mcp : npm));
    await wait(Math.min(remaining, ready ? delay : 30000));
    if (ready) delay = Math.min(delay * 2, 120000);
  }
}

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pkg = process.argv[2];
  if (!['jira', 'confluence', 'bitbucket'].includes(pkg)) throw new Error('Unsupported package');
  const cwd = resolve('packages', pkg);
  await register(JSON.parse(readFileSync(resolve(cwd, 'server.json'), 'utf8')), cwd);
}
