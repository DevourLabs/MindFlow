/* Last file in one executeScript call; the return value stays in extension context. */
(() => {
  const adapter = globalThis.MindFlowAdapters;
  if (location.protocol !== 'https:' ||
      !['chatgpt.com', 'chat.openai.com'].includes(location.hostname)) {
    return { error: 'Apri una conversazione su ChatGPT.' };
  }
  if (document.querySelector('[data-testid="stop-button"]')) {
    return { error: 'Attendi la fine della risposta, poi riprova.' };
  }
  const convKey = adapter.conversationKey('chatgpt', location);
  if (!convKey.startsWith('c-')) {
    return { error: 'Apri una conversazione ChatGPT con un indirizzo dedicato.' };
  }
  return {
    info: { host: 'chatgpt', convKey },
    messages: adapter.extractMessages('chatgpt', document)
  };
})();
