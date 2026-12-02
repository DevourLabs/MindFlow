'use strict';

const $ = id => document.getElementById(id);
let reviewed = null;

$('capture').addEventListener('click', async () => {
  const capture = $('capture');
  capture.disabled = true;
  reviewed = null;
  $('preview').value = '';
  $('review').hidden = true;
  $('status').textContent = 'Lettura in corso…';
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = new URL(tab?.url || 'about:blank');
    if (!tab?.id || url.protocol !== 'https:' ||
        !['chatgpt.com', 'chat.openai.com'].includes(url.hostname)) {
      throw Error('Apri una conversazione su ChatGPT, poi riapri MindFlow.');
    }
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id }, files: ['capture.js']
    });
    const result = await MindFlowExtract.prepare(injection?.result);
    const skipped = result.excluded ? ' Escluse per possibili dati sensibili: ' + result.excluded + '.' : '';
    const duplicates = result.duplicates ? ' Duplicati rimossi: ' + result.duplicates + '.' : '';
    $('status').textContent = (result.count ? 'Coppie rilevate: ' + result.count + '.' :
      'Nessuna coppia esportabile nel testo caricato.') + skipped + duplicates;
    if (result.count) {
      reviewed = result;
      $('preview').value = result.preview;
      $('review').hidden = false;
    }
  } catch (error) {
    $('status').textContent = error.message || 'Impossibile leggere questa scheda.';
  } finally {
    capture.disabled = false;
  }
});

$('download').addEventListener('click', () => {
  if (!reviewed) return;
  const url = URL.createObjectURL(new Blob([reviewed.jsonl], { type: 'application/x-ndjson' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mindflow-dataset-' + new Date().toISOString().slice(0, 10) + '.jsonl';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
});
