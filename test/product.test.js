import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import installer from '../electron-builder.cjs';
import pkg from '../package.json' with { type: 'json' };

test('desktop, web and Windows installer share the Markdown editor identity', async () => {
  const name = 'Markdown 文档查看编辑器';
  assert.equal(pkg.productName, name);
  assert.equal(installer.productName, name);
  assert.equal(installer.nsis.shortcutName, name);
  assert.equal(installer.nsis.uninstallDisplayName, name);
  assert.equal(installer.executableName, 'MarkdownEditor');
  assert.equal(installer.appId, 'io.papersearch.desktop');
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes(`<title>${name}</title>`));
});
