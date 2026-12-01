/* MindFlow personal dataset pilot — no network, no automatic persistence. */
(function(root){
  'use strict';
  const PREFIX='mf.personal.dataset.v1.';
  const hosts=new Set(['chatgpt','claude','gemini','glmchat']);
  const clean=v=>typeof v==='string'?v.trim():'';
  const risky=s=>/[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b(?:sk-[a-zA-Z0-9_-]{12,}|gh[pousr]_[a-zA-Z0-9]{12,}|AKIA[A-Z0-9]{16})\b|(?:password|api[_ -]?key|token)\s*[:=]\s*\S+/i.test(s);
  function latest(info,messages){
    if(!hosts.has(info?.host)||!clean(info?.convKey)||!Array.isArray(messages)) throw Error('Apri una chat AI supportata.');
    let prompts=[],answers=[];
    for(const m of messages){const t=clean(m?.text);if(!t)continue;
      if(m.role==='user'){if(answers.length){prompts=[];answers=[];}prompts.push(t);}
      else if(m.role==='assistant'&&prompts.length)answers.push(t);
    }
    if(!prompts.length||!answers.length)throw Error('Nessuna coppia completa disponibile. Attendi la risposta.');
    const prompt=prompts.join('\n\n'),response=answers.join('\n\n');
    if(risky(prompt+'\n'+response))throw Error('Possibili dati sensibili: salvataggio bloccato.');
    return {provider:info.host,convKey:info.convKey,prompt,response};
  }
  async function digest(s){const bytes=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
  async function record(pair,summary){
    summary=clean(summary);if(risky(summary))throw Error('Possibili dati sensibili nel riassunto.');
    const conversation=await digest(JSON.stringify([pair.provider,pair.convKey]));
    const id=await digest(JSON.stringify([conversation,pair.prompt,pair.response]));
    return {schema_version:1,id,provider:pair.provider,conversation,prompt:pair.prompt,response:pair.response,summary:summary||null,review_status:'unverified',intended_use:'personal_reference',captured_at:new Date().toISOString()};
  }
  function jsonl(records){return records.map(x=>JSON.stringify(x)).join('\n')+(records.length?'\n':'');}
  function init(getSnapshot){
    const $=id=>document.getElementById(id),save=$('mf-ds-save'),exportBtn=$('mf-ds-export'),remove=$('mf-ds-clear'),preview=$('mf-ds-preview'),confirm=$('mf-ds-confirm'),cancel=$('mf-ds-cancel'),summary=$('mf-ds-summary'),status=$('mf-ds-status');
    let pair=null,busy=false,deleteArmed=false;
    const say=t=>{status.textContent=t;};
    function store(method,arg){return new Promise((resolve,reject)=>{
      if(typeof chrome==='undefined'||!chrome.runtime?.id||!chrome.storage?.local){reject(Error('Disponibile solo nell’estensione installata.'));return;}
      try{chrome.storage.local[method](arg,result=>{const err=chrome.runtime.lastError;if(err)reject(Error(err.message));else resolve(result);});}catch(e){reject(e);}
    });}
    async function all(){const data=await store('get',null);return Object.entries(data).filter(([k,v])=>k.startsWith(PREFIX)&&v&&v.schema_version===1);}
    function close(){pair=null;preview.hidden=true;summary.value='';$('mf-ds-text').value='';}
    async function run(fn){if(busy)return;busy=true;[save,exportBtn,remove,confirm,cancel].forEach(b=>b.disabled=true);try{await fn();}catch(e){say('Errore: '+e.message);}finally{busy=false;[save,exportBtn,remove,confirm,cancel].forEach(b=>b.disabled=false);}}
    save.addEventListener('click',()=>run(async()=>{deleteArmed=false;close();const s=getSnapshot();pair=latest(s.info,s.messages);$('mf-ds-text').value='DOMANDA\n'+pair.prompt+'\n\nRISPOSTA\n'+pair.response;preview.hidden=false;say('Verifica che la risposta sia terminata e che il testo sia adatto al tuo archivio.');}));
    cancel.addEventListener('click',()=>{close();say('Salvataggio annullato.');});
    confirm.addEventListener('click',()=>run(async()=>{if(!pair)return;const s=getSnapshot(),now=latest(s.info,s.messages);if(JSON.stringify(now)!==JSON.stringify(pair)){close();throw Error('La chat o la risposta è cambiata. Riapri l’anteprima.');}const r=await record(pair,summary.value),key=PREFIX+r.id,old=await store('get',key);if(old[key]){close();say('Risposta già nel dataset.');return;}await store('set',{[key]:r});close();say('Salvato nel dataset locale.');}));
    exportBtn.addEventListener('click',()=>run(async()=>{deleteArmed=false;const rows=(await all()).map(x=>x[1]).sort((a,b)=>a.captured_at.localeCompare(b.captured_at));if(!rows.length){say('Dataset vuoto.');return;}const url=URL.createObjectURL(new Blob([jsonl(rows)],{type:'application/x-ndjson'}));const a=document.createElement('a');a.href=url;a.download='mindflow-personal-dataset-'+new Date().toISOString().slice(0,10)+'.jsonl';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);say('Esportazione richiesta: '+rows.length+' record.');}));
    remove.addEventListener('click',()=>run(async()=>{close();if(!deleteArmed){deleteArmed=true;say('Premi di nuovo Svuota dataset per eliminare l’archivio locale.');return;}deleteArmed=false;const rows=await all();if(rows.length)await store('remove',rows.map(x=>x[0]));say('Dataset locale svuotato. I file esportati non vengono eliminati.');}));
    all().then(rows=>{if(!busy)say(rows.length+' record locali.');}).catch(()=>{});
  }
  const api={latest,record,jsonl,init};root.MindFlowDataset=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
