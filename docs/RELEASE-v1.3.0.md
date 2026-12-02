# MindFlow 1.3.0 — Personal AI Memory & Dataset

## English

MindFlow is an independent, local-first browser extension for turning AI conversations into a personal knowledge archive.

- **Save to dataset:** a permanent action to review and save the latest question and answer, with an optional personal summary, provider, timestamp and deduplication. Export as JSONL or clear the local archive.
- **Long conversations:** collection now checks the actual scroll position instead of stopping when the number of visible messages remains unchanged. Partial collections are reported; very long or virtualized chats remain subject to collection limits.
- **Incremental graph updates:** after the first manual graph, auto-update processes eligible small batches after a quiet period, using only a configured local engine. The option can be disabled. This does not guarantee lower peak RAM or remove the 400-message registry limit.
- **Italian / English:** choose your interface language in the panel or settings. New generated summaries, key decisions and chapter titles are requested in that language, regardless of the chat language. Existing checkpoints are not translated. Some advanced diagnostics can still appear in Italian; small models may not always follow language instructions.
- **Privacy:** no DevourLabs backend, telemetry or automatic dataset upload. Dataset saving requires your confirmation. Local records are not encrypted; exported files remain under your control. The sensitive-text filter is only a heuristic. Avoid saving confidential or unauthorized material.

### Install / update (Chrome)

Download the [Chrome v1.3.0 ZIP](https://github.com/DevourLabs/MindFlow/raw/refs/heads/main/docs/downloads/mindflow-extension-v1.3.0.zip), extract it, open `chrome://extensions`, enable Developer mode, select Load unpacked and select the folder containing manifest.json. To retain the same extension identity, back up your dataset first, then update the existing unpacked folder and reload. No Chrome Web Store release is implied.

## Italiano

MindFlow 1.3.0 aggiunge un archivio personale indipendente dalle singole AI.

- **Salva nel dataset:** comando permanente, anteprima e conferma della coppia domanda/risposta, riassunto facoltativo, deduplicazione ed export JSONL.
- **Chat lunghe:** scorrimento corretto con verifica del fondo effettivo e segnalazione delle raccolte incomplete.
- **Aggiornamento incrementale:** dopo il primo grafo manuale, piccoli blocchi vengono elaborati automaticamente solo tramite motore locale attivo; disattivabile. Il limite del registro a 400 messaggi rimane.
- **IT/EN:** interfaccia selezionabile e richiesta al modello di generare nuovi riassunti, decisioni e titoli nella lingua scelta. I checkpoint precedenti non cambiano; alcune diagnostiche restano in italiano.
- **Privacy:** archivio locale non cifrato, salvataggio esplicito, niente telemetria o sincronizzazione automatica. Il filtro dei dati sensibili non garantisce anonimizzazione.

Installazione: scarica lo [ZIP Chrome v1.3.0](https://github.com/DevourLabs/MindFlow/raw/refs/heads/main/docs/downloads/mindflow-extension-v1.3.0.zip), estrailo e carica la cartella contenente manifest.json tramite `chrome://extensions` in modalità sviluppatore.

MIT · DevourLabs · 2 December 2026.
