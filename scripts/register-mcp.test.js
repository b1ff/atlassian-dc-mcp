import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from './register-mcp.js';

const metadata = { name: '@example/test', version: '1.2.3' };
const server = {
  name: 'io.github.example/test', version: metadata.version,
  packages: [{ identifier: metadata.name, version: metadata.version }],
};

function fixture() {
  let time = 0;
  const calls = [];
  const waits = [];
  return {
    calls, waits,
    now: () => time,
    wait(ms) { waits.push(ms); time += ms; },
    get(url) {
      if (url === 'https://registry.npmjs.org/@example/test/1.2.3') return metadata;
      assert.equal(url, 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.example%2Ftest/versions/1.2.3');
      return null;
    },
    invoke([command]) { calls.push(command); },
  };
}

test('already registered versions need no login or publish', async () => {
  const f = fixture();
  f.get = () => ({ server });
  await register(server, '.', f);
  assert.deepEqual(f.calls, []);
});

test('polls npm then backs off on propagation and temporary failures', async () => {
  const f = fixture();
  const get = f.get;
  f.get = url => f.now() < 30000 ? null : get(url);
  const failures = [
    "NPM package 'test' exists, but version '1.2.3' was not found (status: 404)",
    'ECONNRESET', 'server returned status 503', 'HTTP 429', 'ETIMEDOUT',
  ];
  f.invoke = ([command]) => {
    if (command === 'publish' && failures.length) throw new Error(failures.shift());
  };
  await register(server, '.', f);
  assert.deepEqual(f.waits, [30000, 15000, 30000, 60000, 120000, 120000]);
});

test('rechecks registration after a lost publish response', async () => {
  const f = fixture();
  const get = f.get;
  f.get = url => f.calls.length ? { server } : get(url);
  f.invoke = ([command]) => {
    f.calls.push(command);
    if (command === 'publish') throw new Error('ECONNRESET');
  };
  await register(server, '.', f);
  assert.deepEqual(f.calls, ['login', 'publish']);
});

test('mismatched npm metadata cannot trigger publishing', async () => {
  const f = fixture();
  f.get = url => url.includes('npmjs.org') ? { ...metadata, version: '1.2.2' } : null;
  await assert.rejects(register(server, '.', f), /Unexpected npm metadata/);
  assert.deepEqual(f.calls, []);
});

test('invalid configuration fails immediately', async () => {
  const f = fixture();
  f.invoke = () => { throw new Error('status 400: invalid configuration'); };
  await assert.rejects(register(server, '.', f), /invalid configuration/);
  assert.deepEqual(f.waits, []);
});

test('npm and registry each have a bounded wait', async () => {
  const f = fixture();
  const get = f.get;
  f.get = url => f.now() < 900000 ? null : get(url);
  f.invoke = () => { throw new Error('HTTP 503'); };
  await assert.rejects(register(server, '.', f), /Timed out/);
  assert.equal(f.now(), 1800000);
});
