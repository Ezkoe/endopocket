/* EndoPocket 1.0 — funzioni pure, condivise con i test. */
(function (root) {
  'use strict';
  const normalize = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const index = d => normalize([d.brand, d.active, d.group, d.form, d.strengths, ...(d.aliases || [])].join(' '));
  const parseRenal = value => {
    if (String(value ?? '').trim() === '') return {value:null,error:''};
    const text = String(value).trim();
    if (!/^\d+(?:[.,]\d+)?$/.test(text)) return {value:null,error:'Inserisci un valore da 0 a 200.'};
    const n = Number(text.replace(',', '.'));
    if (!Number.isFinite(n) || n < 0 || n > 200) return {value:null,error:'Inserisci un valore da 0 a 200.'};
    return {value:n,error:''};
  };
  function renal(d, value, dialysis = false, continuation = false) {
    const r = d.renal;
    if (d.status === 'historic') return {level:'archive', text:'Voce storica: non per nuove prescrizioni.'};
    if (!r) return {level:'unknown',text:'Verifica il RCP: dati renali non disponibili.'};
    if (dialysis) return {level:r.dialysisLevel || 'unknown',text:r.dialysis || 'Dialisi: verificare il RCP e il contesto clinico.'};
    if (value === null) return {level:'neutral',text:r.text};
    if (r.metric === 'CrCl') return {level:'unknown',text:'Il RCP usa la clearance della creatinina (CrCl, mL/min). L’eGFR inserito non è intercambiabile. '+r.text};
    if (r.metric === 'qualitative') return {level:'unknown',text:'Il RCP usa una definizione clinica di insufficienza renale. '+r.text};
    for (const band of r.bands || []) {
      if (value < band.below) return {level:continuation && band.continueLevel ? band.continueLevel : band.level, text:continuation && band.continueText ? band.continueText : band.text};
    }
    return {level:r.defaultLevel || 'standard',text:r.defaultText || r.text};
  }
  function filter(drugs, opts = {}) {
    const tokens = normalize(opts.query).split(' ').filter(Boolean);
    return drugs.filter(d => {
      if (!opts.historic && d.status === 'historic') return false;
      if (opts.group && d.group !== opts.group) return false;
      if (opts.favorites && !opts.favorites.includes(d.id)) return false;
      if (tokens.some(t => !index(d).includes(t))) return false;
      if (opts.renalOnly && (opts.egfr !== null || opts.dialysis)) {
        const result = renal(d,opts.egfr,opts.dialysis,opts.continuation);
        // Unknown and CrCl stay visible: uncertainty must never become a green light.
        if (['avoid','contraindicated','archive'].includes(result.level)) return false;
      }
      return true;
    }).sort((a,b) => a.brand.localeCompare(b.brand,'it'));
  }
  function load(storage,key,fallback) { try { const raw=storage.getItem(key); return raw===null?fallback:JSON.parse(raw); } catch { return fallback; } }
  function save(storage,key,value) { try { storage.setItem(key,JSON.stringify(value)); return true; } catch { return false; } }
  root.EndoCore = Object.freeze({normalize,index,parseRenal,renal,filter,load,save});
})(globalThis);
