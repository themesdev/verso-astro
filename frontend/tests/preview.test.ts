// The preview's redirects (/preview/… without the cookie, and leaving the preview) go to a path on this site only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localPath } from '../src/lib/preview.ts';

test('localPath: never another host', () => {
  for (const p of ['//evil.example/x', '/\\evil.example', '\\\\evil', '/\t/evil.example', '\n//evil', ' //evil', '///a', 'https://evil.example/', '/%2F%2Fevil']) {
    const out = localPath(p);
    assert.ok(out.startsWith('/') && !out.startsWith('//'), `${JSON.stringify(p)} → ${out}`);
    assert.equal(new URL(out, 'https://site.example').host, 'site.example', `${JSON.stringify(p)} → ${out}`);
  }
});

test('localPath: ordinary paths unchanged', () => {
  assert.equal(localPath(''), '/');
  assert.equal(localPath('/'), '/');
  assert.equal(localPath('/pricing/'), '/pricing/');
  assert.equal(localPath('pricing/'), '/pricing/');
  assert.equal(localPath('blog/a-post/'), '/blog/a-post/');
});
