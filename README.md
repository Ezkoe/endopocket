# EndoPocket 1.0

PWA statica per la consultazione ambulatoriale degli antidiabetici non insulinici nel DM2 adulto, centrata sulla pratica italiana. Progetto preparato per il repository esistente **Ezkoe/endopocket**.

## Funzioni

- 50 schede: 45 non storiche (comprese cessazione commerciale e autorizzazione con disponibilità italiana non verificata), 5 storiche.
- Ricerca per marchio, principio attivo, sinonimo e classe; preferiti persistenti sul dispositivo.
- Filtro renale con distinzione nuovo inizio/continuazione, dialisi e CrCl rispetto a eGFR.
- Tema chiaro/scuro/sistema; testo base 18 px e ingrandimento 100–150%; layout da 320 px.
- Cache dell'intera app e del catalogo; avviso di nuova versione e aggiornamento esplicito.
- Esportazione/ripristino dei preferiti e delle impostazioni.

## GitHub Pages

Non occorre una compilazione. Caricare **i contenuti estratti** dell'archivio nella radice del repository: `index.html` deve essere al primo livello, insieme a `app.js`, `styles.css` e alla cartella `icons`.

Su GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save. L'indirizzo previsto è [ezkoe.github.io/endopocket](https://ezkoe.github.io/endopocket/). Il ramo effettivo può avere un nome diverso: usare quello contenente i file. La pubblicazione non è stata effettuata durante la generazione dello ZIP.

Percorsi, manifest e service worker sono relativi e predisposti per il sottopercorso `/endopocket/`.

## iPhone

Aprire il sito pubblicato in Safari, poi Condividi > Aggiungi alla schermata Home. Se disponibile, attivare “Apri come app web”. Aprire l'icona online e attendere “Pronto offline”. Per il collaudo effettivo: attivare modalità aereo, chiudere e riaprire l'app e cercare una scheda non consultata in precedenza.

L'apertura di `index.html` come file permette una verifica dell'interfaccia, ma non registra un service worker: la PWA richiede HTTPS o localhost. L'installazione su iPhone non è stata ancora verificata su dispositivo reale.

## Dati e fonti

`drug-data.js` contiene il catalogo caricato dall'app; `catalogue.json` è la copia leggibile per manutenzione. Per modificarlo, mantenere i due file coerenti. `FONTI.md` raccoglie la bibliografia per scheda, le date, le esclusioni e le divergenze riscontrate. I documenti originali EMA/AIFA non sono redistribuiti nello ZIP.

Sono sintetizzati dosi, timing, titolazioni, limiti renali, controlli, controindicazioni e precauzioni. Le checklist di follow-up editoriali sono distinte dai requisiti del RCP. Non è un elenco di ogni confezione o equivalente, né una certificazione della disponibilità/rimborsabilità italiana. Non viene proposta una terapia personale né calcolata automaticamente una prescrizione.

## Test e manutenzione

Con Node 18 o successivo: `node tests/node-runner.cjs` (senza dipendenze). Per i test del catalogo nel browser: aprire `tests/index.html`. Per gli 11 test reali DOM: `tests/ui.html`; il test salva e ripristina le impostazioni/preferiti di quell'origine. La pagina di test dell'interfaccia non è una schermata dell'app.

A ogni modifica dei file precaricati cambiare `VERSION` in `sw.js` e pubblicare tutti i file insieme. Il service worker mantiene una versione coerente del catalogo finché l'utente accetta l'aggiornamento; non applica aggiornamenti clinici automatici da EMA/AIFA. Il controllo aggiornamenti in Impostazioni verifica nuove versioni pubblicate dell'app.

Per dettagli sulle verifiche eseguite consultare `VERIFICA.md`.
