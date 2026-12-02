/* Converts one reviewed DOM snapshot; never stores messages or calls a model. */
(function (root) {
  'use strict';
  const dataset = root.MindFlowDataset || (typeof require === 'function'
    ? require('../../mindflow-extension/dataset.js') : null);
  const clean = value => typeof value === 'string' ? value.trim() : '';

  async function prepare(snapshot) {
    if (snapshot?.error) throw Error(snapshot.error);
    const { info, messages } = snapshot || {};
    if (info?.host !== 'chatgpt' || !clean(info.convKey).startsWith('c-') || !Array.isArray(messages)) {
      throw Error('Nessuna conversazione ChatGPT disponibile.');
    }
    const seen = new Set();
    const pairs = [];
    let turn = [], hasAnswer = false, excluded = 0, duplicates = 0;
    async function finish() {
      if (!hasAnswer || !turn.length || turn[0].role !== 'user') return;
      let pair;
      try {
        pair = dataset.latest(info, turn);
      } catch (error) {
        // With a valid host and a complete non-empty turn, the validation
        // failure here is the Companion's sensitive-pattern filter.
        excluded++;
        return;
      }
      const row = await dataset.record(pair, '');
      if (seen.has(row.id)) { duplicates++; return; }
      seen.add(row.id);
      pairs.push(row);
    }
    for (const msg of messages) {
      if (msg?.role === 'user') {
        const text = clean(msg.text);
        if (hasAnswer) { await finish(); turn = []; hasAnswer = false; }
        // An empty user turn is a boundary: don't attach its reply to a
        // preceding prompt that may have lacked a response.
        if (!text) { turn = []; continue; }
        turn.push({ role: 'user', text });
      } else if (msg?.role === 'assistant' && turn.length && clean(msg.text)) {
        turn.push({ role: 'assistant', text: clean(msg.text) });
        hasAnswer = true;
      }
    }
    await finish();
    return { count: pairs.length, excluded, duplicates, jsonl: dataset.jsonl(pairs),
      preview: pairs.map((row, i) => (i + 1) + '. DOMANDA\n' + row.prompt +
        '\n\nRISPOSTA\n' + row.response).join('\n\n──────────\n\n') };
  }
  const api = { prepare };
  root.MindFlowExtract = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
