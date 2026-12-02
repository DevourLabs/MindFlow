/* Shared pilot localization — only extension-owned UI, never chat content. */
(function(){
 const map={
  "Salva nel dataset": "Save to dataset",
  "Esporta JSONL": "Export JSONL",
  "Svuota dataset": "Clear dataset",
  "Ultima domanda e risposta — verifica il testo": "Latest question and answer — review text",
  "Riassunto personale (facoltativo)": "Personal summary (optional)",
  "Conferma risposta completa": "Confirm completed response",
  "Annulla": "Cancel",
  "Archivio personale locale": "Local personal archive",
  "Aggiornamento automatico": "Auto-update",
  "Costruisci il grafo": "Build graph",
  "Aggiorna grafo": "Update graph",
  "Compila contesto": "Compile context",
  "Copia": "Copy",
  "Incolla nella chat": "Paste into chat",
  "messaggi letti": "messages read",
  "checkpoint": "checkpoints",
  "token compilati": "compiled tokens",
  "percorso attivo": "active path",
  "Vai al messaggio": "Go to message",
  "Imposta come checkpoint attivo": "Set as active checkpoint",
  "Importa una chat passata": "Import a previous chat",
  "Raccogli questa pagina": "Collect this page",
  "Incolla testo": "Paste text",
  "Da file": "From file",
  "Crea il grafo": "Create graph",
  "Diagnostica pagina e copia": "Copy page diagnostics",
  "Preparazione…": "Preparing…",
  "Importa": "Import",
  "Il grafo nasce con un click.": "Build your graph in one click.",
  "Apri un chatbot in una nuova scheda:": "Open a chatbot in a new tab:",
  "In attesa della chat…": "Waiting for chat…",
  "Impostazioni motore": "Engine settings",
  "Nascondi pannello": "Hide panel",
  "Sessioni e chatbot": "Sessions and chatbots",
  "Chiudi dettagli": "Close details",
  "Chiudi importazione": "Close import",
  "Stato del motore di riassunto": "Summarization engine status",
  "Stato motore": "Engine status",
  "Adatta e centra": "Fit and center",
  "Leggo la chat in silenzio…": "Reading chat…",
  "modello mancante": "Model missing",
  "motore locale": "Local engine",
  "verifica motore…": "Checking engine…",
  "ricarica la pagina": "Reload page",
  "motore spento": "Engine offline",
  "Dataset vuoto.": "Dataset is empty.",
  "Salvato nel dataset locale.": "Saved to local dataset.",
  "Risposta già nel dataset.": "Already in dataset.",
  "Salvataggio annullato.": "Save cancelled.",
  "Verifica che la risposta sia terminata e che il testo sia adatto al tuo archivio.": "Check that the answer is finished and suitable for your archive.",
  "Premi di nuovo Svuota dataset per eliminare l’archivio locale.": "Press Clear dataset again to delete the local archive.",
  "Dataset locale svuotato. I file esportati non vengono eliminati.": "Local dataset cleared. Exported files are not deleted.",
  "Impostazioni": "Settings",
  "MindFlow Companion — Impostazioni": "MindFlow Companion — Settings",
  "Impostazioni del motore di riassunto e del comportamento del pannello.": "Summarization engine and panel settings.",
  "Motore": "Engine",
  "Tipo di motore": "Engine type",
  "Endpoint base": "Base endpoint",
  "Modello": "Model",
  "Ollama (nativo, http://127.0.0.1:11434)": "Ollama (native, http://127.0.0.1:11434)",
  "OpenAI-compatibile locale (LM Studio, llama.cpp, vLLM…)": "Local OpenAI-compatible (LM Studio, llama.cpp, vLLM…)",
  "Chiave OpenAI": "OpenAI key",
  "Chiave Anthropic": "Anthropic key",
  "Chiave (opzionale)": "Key (optional)",
  "es. qwen2.5:7b-instruct": "e.g. qwen2.5:7b-instruct",
  "Bearer opzionale per il server locale": "Optional bearer token for the local server",
  "Rileva automaticamente": "Auto-detect",
  "Test connessione": "Test connection",
  "Prova riassunto": "Test summary",
  "Comportamento": "Behavior",
  "Lingua interfaccia": "Interface language",
  "Sblocca Ollama (una volta sola)": "Allow Ollama access (one-time setup)",
  "Non riesco a connettermi — guida completa": "Connection troubleshooting",
  "La mappa degli errori": "Error guide",
  "LM Studio (porta + CORS: il caso più comune)": "LM Studio (port + CORS: most common issue)",
  "Controlli generali (tutti i motori)": "General checks (all engines)",
  "Esci da Ollama": "Quit Ollama",
  "Riavvia Ollama": "Restart Ollama",
  "Terminale:": "Terminal:",
  "Prima costruisci il grafo manualmente. Poi l’aggiornamento automatico può comprimere piccoli blocchi di nuovi messaggi, solo con un motore locale collegato. Puoi disattivarlo nel pannello.": "Build the graph manually first. Auto-update can then compress small batches of new messages, only when a local engine is connected. You can turn it off in the panel.",
  "MindFlow Companion — companion di memoria per ChatGPT, Claude e Gemini.": "MindFlow Companion — memory for ChatGPT, Claude and Gemini.",
  "Motore non configurato": "Engine not configured",
  "Apri le impostazioni per collegare Ollama o un motore cloud.": "Open settings to connect Ollama or a cloud engine.",
  "Riverifica la connessione": "Recheck connection",
  "Chat corrente": "Current chat",
  "Questa scheda": "This tab",
  "Azioni rapide": "Quick actions",
  "Apri il grafo qui": "Open graph here",
  "Raccogli la chat intera": "Collect entire chat",
  "Tutto resta sul tuo computer.": "Everything stays on your computer.",
  "Modello non impostato": "No model selected",
  "Verifica del motore…": "Checking engine…",
  "sonda il motore configurato": "Testing configured engine",
  "nessun motore salvato": "No saved engine",
  "motore non raggiungibile": "Engine unreachable",
  "MindFlow non attivo": "MindFlow inactive",
  "Ollama blocca l'estensione (403)": "Ollama blocks extension (403)",
  "Contesto estensione assente": "Extension context unavailable",
  "popup fuori contesto": "Popup outside extension context",
  "Questa scheda non ha il companion (o la pagina va ricaricata dopo l'installazione/aggiornamento).": "MindFlow is not available in this tab (or reload the page after installing/updating).",
  "Non riesco a comunicare con questa scheda: ricarica la pagina della chat e riprova.": "Cannot reach this tab: reload the chat page and try again.",
  "Raccolta avviata: il pannello scorre la chat e costruisce il grafo completo.": "Collection started: the panel scrolls the chat and builds the graph.",
  "La connessione può funzionare, ma senza un modello scelto i checkpoint vengono rifiutati. Apri le impostazioni e scegli il modello (es. gemma3).": "The connection may work, but checkpoints need a selected model. Open settings and choose a model (e.g. gemma3).",
  "Il modello è impostato ma il motore non risponde bene: verifica l'URL nelle impostazioni.": "The model is configured but the engine returned an error. Check the URL in settings.",
  "Il motore è configurato ma non risponde: avvialo (es. `ollama serve`). Finché non risponde, i checkpoint restano in pausa.": "The engine is configured but unreachable. Start it (e.g. `ollama serve`). Checkpoints remain paused until it responds.",
  "Apri le impostazioni: la rilevazione automatica trova Ollama (o LM Studio, llama.cpp, vLLM…) e imposta anche il modello.": "Open settings: auto-detection finds Ollama (or LM Studio, llama.cpp, vLLM…) and sets the model.",
  "Raccolgo la conversazione, il motore la divide in capitoli e comprime ogni capitolo in un checkpoint: una catena leggibile come un indice. Puoi anche partire da testo incollato o da un file.": "Collect the conversation, divide it into chapters, and compress each chapter into a checkpoint. You can also start from pasted text or a file.",
  "Il contesto compilato apparirà qui: percorso di checkpoint + messaggi vivi dopo l'ultimo checkpoint. Copialo o iniettalo direttamente nel prompt della chat.": "Compiled context appears here: checkpoints plus messages after the latest checkpoint. Copy or insert it into the chat prompt.",
  "Costruisci il grafo da una conversazione lunga che esiste già: la pagina aperta, il testo incollato o l'esportazione di ChatGPT.": "Build a graph from an existing long conversation: the open page, pasted text or a ChatGPT export.",
  "Scorre la chat aperta dall'inizio alla fine e raccoglie ogni messaggio.": "Scroll the open chat from start to finish and collect its messages.",
  "Qualsiasi chat: copiala e incollala, riconosco i turni da solo.": "Paste any chat; MindFlow detects turns automatically.",
  "Export .json di ChatGPT, oppure .txt / .md.": "ChatGPT .json export, or .txt / .md file.",
  "Titolo del grafo (opzionale)": "Graph title (optional)",
  "Sicurezza: tutto resta sul tuo computer (storage locale dell'estensione). Il riassunto usa solo il motore che hai configurato.": "Data stays in local extension storage. Summaries use the engine you configured.",
  "Il motore comprime i segmenti di chat in checkpoint. Può essere un modello": "The engine compresses chat segments into checkpoints. It can be a",
  "locale": "local model",
  "(Ollama, LM Studio, llama.cpp, vLLM: gira sul tuo computer, gratis e privato) oppure una": "(Ollama, LM Studio, llama.cpp, vLLM: runs on your computer, free and private) or an",
  "API": "API",
  "(OpenAI, Anthropic).": "(OpenAI, Anthropic).",
  "Per i checkpoint basta un modello piccolo (3B–8B): veloce e gratuito. Per Ollama usa l'ID esatto di": "A small model (3B–8B) is enough for checkpoints. For Ollama, use the exact ID from",
  "Le chiavi restano nel": "Keys are stored in",
  "chrome.storage locale": "local chrome.storage",
  "del tuo browser: non lasciano mai il computer, tranne verso il provider che scegli. MindFlow non ha alcun server.": "in your browser; they are only sent to the provider you choose. MindFlow has no server.",
  "«Rileva automaticamente» prova Ollama, LM Studio, llama.cpp, vLLM, Jan, KoboldCpp, GPT4All e text-generation-webui sulle porte predefinite e compila i campi per te. «Prova riassunto» chiede al motore di comprimere un segmento d'esempio: è la verifica END-TO-END che il checkpoint verrà generato dal modello configurato.": "Auto-detect checks Ollama, LM Studio, llama.cpp, vLLM, Jan, KoboldCpp, GPT4All and text-generation-webui on their usual ports and fills the fields. Test summary runs an end-to-end checkpoint using the configured model."
};
 const rev=Object.fromEntries(Object.entries(map).map(([k,v])=>[v,k]));
 const panel=!!document.getElementById("mf-language")&&!!document.getElementById("mf-ds-save");
 const options=!!document.getElementById("opt-kind");
 const popup=!!document.getElementById("pp-btn-settings");
 if(!panel&&!options&&!popup)return;
 const selector=panel?".mf-ds, .mf-actions, .mf-secondary, .mf-stats, .mf-legend, .mf-head-actions, .mf-d-actions, .mf-import-head, .mf-import-grid, .mf-sess-open p, #mf-empty-build, #mf-empty-import, #mf-graph-empty p, #mf-ds-status, #mf-engine-label, #mf-status, #mf-i-title, .mf-i-note":options?"main, head title":".pp-block, .pp-actions, .pp-foot";
 const sel=document.getElementById("mf-language");
 let lang="it",queued=false;
 const norm=s=>s.trim().replace(/\s+/g," ");
 function translated(s,dict){const key=norm(s);return dict[key]?s.replace(s.trim(),dict[key]):s;}
 function translate(){
   queued=false;const dict=lang==="en"?map:rev;document.documentElement.lang=lang;
   document.querySelectorAll(selector).forEach(el=>{
     const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
     while(n=walk.nextNode()){if(n.parentElement?.closest("script,style,code,pre,textarea,input,#mf-ds-text"))continue;const value=translated(n.nodeValue,dict);if(value!==n.nodeValue)n.nodeValue=value;}
     for(const e of [el,...el.querySelectorAll("[title],[aria-label],[placeholder]")])for(const a of ["title","aria-label","placeholder"]){const k=e.getAttribute(a);if(k){const next=translated(k,dict);if(next!==k)e.setAttribute(a,next);}}
   });
 }
 function schedule(){if(!queued){queued=true;queueMicrotask(translate);}}
 function set(v){lang=v==="en"?"en":"it";if(sel)sel.value=lang;schedule();}
 if(sel)sel.addEventListener("change",()=>{set(sel.value);if(typeof chrome!=="undefined"&&chrome.storage?.local)chrome.storage.local.set({"mf.pilot.lang":lang});});
 if(typeof chrome!=="undefined"&&chrome.storage?.local){
   chrome.storage.local.get("mf.pilot.lang",r=>set(r["mf.pilot.lang"]??(navigator.language?.toLowerCase().startsWith("it")?"it":"en")));
   chrome.storage.onChanged?.addListener((c,area)=>{if(area==="local"&&c["mf.pilot.lang"])set(c["mf.pilot.lang"].newValue);});
 }
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true});schedule();
})();
