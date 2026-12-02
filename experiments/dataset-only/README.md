# MindFlow Dataset · DOT-001 preview

Esperimento Chrome desktop separato da MindFlow Companion 1.3.0: un clic per
leggere la scheda ChatGPT, anteprima, poi scarica le coppie come JSONL v1.
Non serve Ollama, alcun altro modello, un account aggiuntivo o una chiave.
Non importa o modifica l’archivio della 1.3.

## Prova senza terminale

1. Estrai `MindFlow-Dataset-DOT-001-Chrome.zip`.
2. Su Chrome desktop apri `chrome://extensions`, attiva *Modalità sviluppatore*
   e usa *Carica estensione non pacchettizzata*. Seleziona la cartella che contiene
   direttamente `manifest.json`. La 1.3 può restare installata.
3. Apri una chat ChatGPT già salvata, con una risposta terminata. Dal menu
   Estensioni apri *MindFlow Dataset — Preview* e premi **Leggi la scheda ChatGPT**.
4. Controlla testo e numero di coppie. Premi **Scarica JSONL** e confronta almeno
   una riga di domanda/risposta con la chat.
5. Per tornare indietro rimuovi solo *MindFlow Dataset — Preview*.

## Limiti

Esporta solo il testo già caricato nel DOM della singola chat attiva. Non
scorre, non accede ad altre chat, non ricostruisce rami o allegati e non può
garantire completezza. I selettori e il limite di 8.000 caratteri per
messaggio sono quelli ereditati dall’adattatore 1.3. Chat lunghe o virtualizzate
possono mancare di parti. Il filtro del Companion esclude alcuni pattern
sensibili, ma **non anonimizza**. L'anteprima non è un archivio: chiuderla
annulla la sessione; il file scaricato è in chiaro e va gestito come la chat.
Non c’è deduplicazione tra file, ma ogni record mantiene un ID deterministico
compatibile con la 1.3. Nessun riassunto viene generato.

## Build e test per chi revisiona il codice

```sh
bash scripts/build-dataset-preview.sh
npm install --prefix /tmp/mindflow-qa --ignore-scripts jsdom@26
MF_JSDOM=/tmp/mindflow-qa/node_modules/jsdom node --test scripts/test-dataset-preview.cjs
```

Per ripetere il test sui file effettivamente distribuiti, estrai lo ZIP e
imposta anche `MF_PREVIEW_DIR` sulla cartella che contiene il manifest.
