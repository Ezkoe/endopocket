# EndoPocket 1.0 — Verifiche eseguite

Data: 30 novembre 2026.

## Esito tecnico

- 33/33 test automatici del catalogo, ricerca, preferiti, storage e service worker superati nel runtime JavaScript.
- 11/11 test dell’interfaccia DOM superati in Safari nativo, anche nel formato responsive 390 × 844 px; controlli ripetuti a 320 px.
- Test dell’interfaccia: ricerca, scheda, sezioni cliniche, preferiti, classe, filtro renale, input errato, tema scuro, testo 150%, assenza di overflow e bibliografia.
- Controllo visivo di Home, tema scuro e scheda nel tema chiaro; palette richiesta mantenuta. Il testo colorato sui fondi tenui usa titoli e riepiloghi grandi/grassetti; il corpo clinico è scuro.
- HTML e asset relativi, manifest, dimensioni PNG e coerenza fra JSON e database caricato verificati.

## Offline e aggiornamenti

Il test del service worker ha eseguito il codice effettivo con Cache API simulata, usando il contenuto dei file reali. Verificati installazione completa, navigazione offline, recupero di JS/CSS/catalogo/icone, query string, esclusione di fonti esterne, rilevamento cache incompleta, isolamento della cache e pulizia delle installazioni fallite.

Non è un collaudo end-to-end su HTTPS: l’ambiente non ha consentito l’avvio del server locale. Il collaudo visivo/DOM è stato eseguito su file locali; in tale modalità la cache PWA non viene registrata. L’installazione e il riavvio offline su iPhone reale devono essere provati sul sito pubblicato. Nessuna installazione iPhone è dichiarata già avvenuta.

## Verifica dei contenuti

50 schede, di cui 5 storiche. Per i prodotti centralizzati sono state consultate le sezioni cliniche dei RCP EMA; per i prodotti nazionali sono stati scaricati e letti i PDF originali AIFA. Le date e gli URL sono riportati nelle schede e in FONTI.md. La Nota100 è stata consultata per il perimetro italiano.

Conservate le discrepanze Metfonorm (PDF AIFA datato e non allineato al successivo referral) e Glibomet (testo e tabella renale non concordanti), evitando di trasformarle in indicazioni posologiche automatiche. Per metformina IR è stato scelto il RCP Glucophage AIFA2026.

La verifica redazionale non è una validazione clinica indipendente. Disponibilità commerciale, rimborsabilità della confezione e futuri aggiornamenti non sono certificati. Il limite del filtro CrCl/eGFR è esplicitato nell’app.

## Test riproducibili

Con Node >=18: `node tests/node-runner.cjs`. Nel browser: `tests/index.html` e `tests/ui.html`.

## Distribuzione delle schede

| Classe | Schede |
| --- | ---: |
| Biguanidi | 3 |
| SGLT2 | 4 |
| DPP4 | 5 |
| Glitazoni | 1 |
| GLP1 | 5 |
| GIP/GLP1 | 1 |
| Associazioni | 18 |
| Archivio | 5 |
| Sulfoniluree | 6 |
| Glinidi | 1 |
| Alfa-glucosidasi | 1 |
