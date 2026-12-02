'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { test } = require('node:test');
const { JSDOM } = require(process.env.MF_JSDOM || 'jsdom');
const { prepare } = require('../experiments/dataset-only/extract.js');
const dataset = require('../mindflow-extension/dataset.js');
const experiment = path.join(__dirname, '../experiments/dataset-only');
const shipped = process.env.MF_PREVIEW_DIR || experiment;
const shared = process.env.MF_PREVIEW_DIR || path.join(__dirname, '../mindflow-extension');
const load = (dir, filename) => fs.readFileSync(path.join(dir, filename), 'utf8');
const user = text => ({ role: 'user', text });
const bot = text => ({ role: 'assistant', text });
const info = { host: 'chatgpt', convKey: 'c-12345678' };
const rows = result => result.jsonl.trim().split('\n').filter(Boolean).map(JSON.parse);

test('pairs are ordered and preserve the Companion JSONL schema and IDs', async () => {
  const snapshot = { info, messages: [bot('orphan'), user('one'), bot('a'), bot('b'), user('two'), bot('c'), user('pending')] };
  const out = await prepare(snapshot);
  const items = rows(out);
  assert.equal(out.count, 2);
  assert.deepEqual(items.map(row => [row.prompt, row.response]), [['one', 'a\n\nb'], ['two', 'c']]);
  assert.equal(items[0].schema_version, 1);
  assert.equal(items[0].summary, null);
  assert.equal(items[1].id, (await dataset.record(dataset.latest(info, [user('two'), bot('c')]), '')).id);
  assert(!out.jsonl.includes(info.convKey));
  assert.equal(out.jsonl.at(-1), '\n');
});

test('flags possible secrets, drops duplicates, and does not misattribute empty prompts', async () => {
  const out = await prepare({ info, messages: [
    user('no reply'), user(''), bot('do not pair'),
    user('q'), bot('a'), user('skip'), bot('example@example.org'), user('q'), bot('a')
  ] });
  assert.equal(out.excluded, 1);
  assert.equal(out.duplicates, 1);
  assert.equal(out.count, 1);
  assert(!out.preview.includes('example@example.org'));
  assert(!out.jsonl.includes('do not pair'));
});

test('unsupported, empty and streaming snapshots fail closed or produce no export', async () => {
  await assert.rejects(prepare({ info: { ...info, host: 'claude' }, messages: [] }));
  await assert.rejects(prepare({ error: 'Attendi la fine' }), /Attendi la fine/);
  const out = await prepare({ info, messages: [bot('orphan'), user('pending')] });
  assert.equal(out.count, 0);
  assert.equal(out.jsonl, '');
});

test('packaged popup: real adapter, fixture DOM, preview and downloaded JSONL', async () => {
  const fixtures = new JSDOM('<div data-turn-key="fixture-a">' +
    '<div data-content-search-unit-key="a:user"><div data-user-message-bubble="true">Domanda sintetica</div></div>' +
    '<div data-content-search-unit-key="a:assistant"><div class="markdown">Risposta sintetica</div></div></div>', {
    url: 'https://chatgpt.com/c/12345678', runScripts: 'outside-only'
  });
  const popup = new JSDOM(load(shipped, 'popup.html'), { runScripts: 'outside-only' });
  let calls = 0, downloads = [], blob;
  const w = popup.window;
  Object.defineProperty(w.crypto, 'subtle', { value: globalThis.crypto.subtle });
  w.TextEncoder = TextEncoder;
  w.Blob = Blob;
  w.URL.createObjectURL = value => { blob = value; return 'blob:fixture'; };
  w.HTMLAnchorElement.prototype.click = function () { downloads.push(this.download); };
  w.setTimeout = () => 1;
  let activeUrl = 'https://chatgpt.com/c/12345678';
  w.chrome = { tabs: { query: async () => [{ id: 1, url: activeUrl }] }, scripting: {
    executeScript: async request => {
      calls++;
      assert.equal(request.target.tabId, 1);
      assert.equal(JSON.stringify(request.files), '["capture.js"]');
      if (!process.env.MF_PREVIEW_DIR) fixtures.window.eval(load(shared, 'adapters.js'));
      return [{ result: fixtures.window.eval(load(shipped, 'capture.js')) }];
    }
  }};
  try {
    w.eval(load(shared, 'dataset.js'));
    for (const f of ['extract.js', 'popup.js']) w.eval(load(shipped, f));
    const el = id => w.document.getElementById(id);
    const clickCapture = async () => {
      el('capture').click();
      for (let i = 0; el('capture').disabled && i < 100; i++) await new Promise(r => setTimeout(r, 5));
      assert(!el('capture').disabled);
    };
    assert.equal(calls, 0);
    el('download').click();
    assert.equal(downloads.length, 0);
    await clickCapture();
    assert.equal(el('review').hidden, false, el('status').textContent);
    assert.match(el('preview').value, /Domanda sintetica[\s\S]*Risposta sintetica/);
    el('download').click();
    assert.match(downloads[0], /^mindflow-dataset-.*\.jsonl$/);
    const output = JSON.parse(await blob.text());
    assert.equal(output.prompt, 'Domanda sintetica');
    assert.equal(output.response, 'Risposta sintetica');
    fixtures.window.document.body.insertAdjacentHTML('beforeend', '<button data-testid="stop-button">Stop</button>');
    await clickCapture();
    assert.equal(el('review').hidden, true);
    assert.match(el('status').textContent, /Attendi/);
    activeUrl = 'https://example.test';
    await clickCapture();
    assert.equal(calls, 2);
    el('download').click();
    assert.equal(downloads.length, 1);
  } finally { popup.window.close(); fixtures.window.close(); }
});
