globalThis.ENDO_DB = {
  "version": "1.0.0",
  "checked": "2026-11-30",
  "dateLabel": "30 novembre 2026",
  "groups": [
    "Biguanidi",
    "Sulfoniluree",
    "Glinidi",
    "Alfa-glucosidasi",
    "Glitazoni",
    "DPP4",
    "SGLT2",
    "GLP1",
    "GIP/GLP1",
    "Associazioni",
    "Archivio"
  ],
  "drugs": [
    {
      "id": "metformina-ir",
      "brand": "Glucophage",
      "active": "Metformina · rilascio immediato",
      "group": "Biguanidi",
      "strengths": "500 / 850 / 1.000 mg",
      "preview": "500–850 mg, 2–3 volte/die; max 3 g/die.",
      "dose": "Adulti: 500 o 850 mg 2–3 volte/die; massimo 3 g/die, ridotto secondo funzione renale.",
      "timing": "Durante o dopo i pasti.",
      "titration": "Adattare dopo 10–15 giorni; incrementi lenti per tollerabilità gastrointestinale.",
      "renal": {
        "text": "GFR 60–89: max 3 g/die (IR); 45–59: max 2 g; 30–44: max 1 g; <30 controindicata. A 30–59, iniziare con non oltre metà del massimo e rivedere il rischio di acidosi.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "GFR 30–44: massimo 1.000 mg/die; iniziale non oltre 500 mg/die, dopo valutazione del rischio."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "GFR 45–59: massimo 2.000 mg/die; iniziale non oltre 1.000 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun adattamento renale ulteriore; rispettare il massimo del prodotto.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani o a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Malattie mitocondriali MELAS/MIDD: non raccomandata secondo RCP."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Glucophage IR (documento 07/02/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/794/farmaci/17758/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "Metfonorm",
        "metformin",
        "metformina cloridrato"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "dapagliflozin",
      "brand": "Forxiga",
      "active": "Dapagliflozin",
      "group": "SGLT2",
      "strengths": "5 / 10 mg",
      "preview": "10 mg una volta al giorno.",
      "dose": "10 mg/die. In epatopatia severa: iniziare con 5 mg, poi 10 se tollerato.",
      "timing": "Qualsiasi orario, con o senza cibo.",
      "titration": "Non richiesta nello schema abituale.",
      "renal": {
        "text": "Non iniziare con GFR <25. Nessun adattamento della dose per il rene; effetto glicemico ridotto <45. Il limite di nuovo inizio non è un obbligo automatico di sospensione.",
        "bands": [
          {
            "below": 25,
            "level": "avoid",
            "text": "GFR <25: nuovo inizio non raccomandato.",
            "continueLevel": "caution",
            "continueText": "GFR <25 in terapia: distinguere indicazione cardiorenale e controllo glicemico; rivalutare secondo RCP."
          },
          {
            "below": 45,
            "level": "caution",
            "text": "10 mg/die; effetto glicemico ridotto. Valutare eventuale ulteriore terapia."
          }
        ],
        "metric": "eGFR",
        "defaultText": "10 mg/die; nessun adattamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Forxiga (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/forxiga-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "dapagliflozina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "empagliflozin",
      "brand": "Jardiance",
      "active": "Empagliflozin",
      "group": "SGLT2",
      "strengths": "10 / 25 mg",
      "preview": "10 mg/die; fino a 25 mg se eGFR ≥60.",
      "dose": "10 mg/die. Per maggior controllo glicemico: fino a 25 mg/die se eGFR ≥60 e ben tollerato. Scompenso/CKD: 10 mg/die.",
      "timing": "Con o senza cibo.",
      "titration": "Incrementare solo se necessario e secondo funzione renale.",
      "renal": {
        "text": "Non iniziare con eGFR <20. Con eGFR <60: 10 mg/die. Efficacia glicemica ridotta <45 e verosimilmente assente <30.",
        "bands": [
          {
            "below": 20,
            "level": "avoid",
            "text": "eGFR <20: nuovo inizio non raccomandato.",
            "continueLevel": "caution",
            "continueText": "Terapia già in corso con eGFR <20: rivalutare indicazione, rene e RCP; non avviare nuove prescrizioni."
          },
          {
            "below": 30,
            "level": "caution",
            "text": "10 mg/die; effetto glicemico verosimilmente assente. Distinguere indicazioni cardiorenali."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "eGFR <60: dose 10 mg/die; non aumentare a 25 mg."
          }
        ],
        "metric": "eGFR",
        "defaultText": "10 mg/die iniziali; fino a 25 mg per DM2 se necessario.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Controllare litiemia se terapia con litio: possibile aumento dell’escrezione renale."
      ],
      "sources": [
        {
          "label": "EMA · RCP Jardiance (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/jardiance-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "empagliflozina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "canagliflozin",
      "brand": "Invokana",
      "active": "Canagliflozin",
      "group": "SGLT2",
      "strengths": "100 / 300 mg",
      "preview": "100 mg/die; fino a 300 mg se eGFR ≥60.",
      "dose": "100 mg/die iniziali; fino a 300 mg/die se tollerato, necessario ed eGFR/CrCl ≥60. Malattia renale diabetica: 100 mg/die.",
      "timing": "Preferibilmente prima del primo pasto.",
      "titration": "Correggere ipovolemia prima dell’inizio; prudenza nei fragili.",
      "renal": {
        "text": "eGFR 30–59: 100 mg/die; <30 non iniziare. Proseguimento a 100 mg sotto 30 solo nei pazienti già trattati con UACR >300 mg/g, fino a dialisi/trapianto.",
        "bands": [
          {
            "below": 30,
            "level": "avoid",
            "text": "eGFR <30: non iniziare.",
            "continueLevel": "caution",
            "continueText": "Continuazione 100 mg/die sotto30: condizionata a UACR >300 mg/g; interrompere a dialisi/trapianto."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "eGFR 30–59: 100 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "100 mg/die iniziali; possibile 300 se necessario e tollerato.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Sorvegliare lesioni dei piedi/rischio amputazione; RCP sconsiglia uso con diuretici dell’ansa."
      ],
      "sources": [
        {
          "label": "EMA · RCP Invokana (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/invokana-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "canagliflozina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "ertugliflozin",
      "brand": "Steglatro",
      "active": "Ertugliflozin",
      "group": "SGLT2",
      "strengths": "5 / 15 mg",
      "preview": "5 mg/die; fino a 15 mg/die.",
      "dose": "5 mg/die; aumentare a 15 mg/die se necessario e tollerato.",
      "timing": "Al mattino, con o senza cibo.",
      "titration": "Incremento secondo risposta; correggere prima l’ipovolemia.",
      "renal": {
        "text": "Non iniziare se eGFR/CrCl <45. Interrompere se persistentemente <30; non usare in insufficienza grave/ESRD/dialisi.",
        "bands": [
          {
            "below": 30,
            "level": "avoid",
            "text": "eGFR <30: non usare; interrompere se persistente."
          },
          {
            "below": 45,
            "level": "avoid",
            "text": "eGFR 30–44: nuovo inizio non raccomandato.",
            "continueLevel": "caution",
            "continueText": "eGFR 30–44 in terapia: efficacia ridotta; rivalutare. Interrompere se persistentemente <30."
          }
        ],
        "metric": "eGFR",
        "defaultText": "5 mg/die iniziali; eventuali 15 mg se necessario.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Sorvegliare piedi e lesioni. Epatopatia severa: non raccomandato."
      ],
      "sources": [
        {
          "label": "EMA · RCP Steglatro (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/steglatro-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "ertugliflozina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "sitagliptin",
      "brand": "Januvia",
      "active": "Sitagliptin",
      "group": "DPP4",
      "strengths": "25 / 50 / 100 mg",
      "preview": "100 mg/die; dose ridotta se GFR <45.",
      "dose": "100 mg una volta/die; GFR 30–44: 50 mg/die; <30 o dialisi: 25 mg/die.",
      "timing": "Con o senza cibo; in dialisi indipendente dall’orario della seduta.",
      "titration": "Non richiesta.",
      "renal": {
        "text": "GFR ≥45: 100 mg/die; 30–44: 50 mg/die; <30, ESRD e dialisi: 25 mg/die.",
        "bands": [
          {
            "below": 30,
            "level": "adjust",
            "text": "GFR <30: 25 mg/die."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "GFR 30–44: 50 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "GFR ≥45: 100 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "25 mg/die, indipendentemente dalla seduta; anche dialisi peritoneale.",
        "dialysisLevel": "adjust"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Anamnesi pancreatica/allergica e terapie che causano ipoglicemia."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente per adeguare la dose, ove necessario.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia.",
        "Non usare in gravidanza/allattamento; cautela in epatopatia severa."
      ],
      "sources": [
        {
          "label": "EMA · RCP Januvia (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/it/documents/product-information/januvia-epar-product-information_it.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "Xelevia",
        "Tesavel",
        "sitagliptina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Assumere appena ricordato; non raddoppiare nello stesso giorno."
    },
    {
      "id": "linagliptin",
      "brand": "Trajenta",
      "active": "Linagliptin",
      "group": "DPP4",
      "strengths": "5 mg",
      "preview": "5 mg una volta al giorno.",
      "dose": "5 mg una volta al giorno, senza adattamento renale.",
      "timing": "Qualsiasi orario, con o senza cibo.",
      "titration": "Non richiesta.",
      "renal": {
        "text": "Nessun aggiustamento richiesto in insufficienza renale.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "5 mg/die; nessun aggiustamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Nessun aggiustamento renale richiesto dal RCP; valutare il contesto clinico.",
        "dialysisLevel": "standard"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Anamnesi pancreatica/allergica e terapie che causano ipoglicemia."
      ],
      "followup": [
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia.",
        "Forti induttori P-gp/CYP3A4 (es. rifampicina): possibile riduzione di efficacia. Gravidanza: preferire evitare."
      ],
      "sources": [
        {
          "label": "EMA · RCP Trajenta (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/trajenta-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "linagliptina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Assumere appena ricordato; non raddoppiare nello stesso giorno."
    },
    {
      "id": "vildagliptin",
      "brand": "Galvus",
      "active": "Vildagliptin",
      "group": "DPP4",
      "strengths": "50 mg",
      "preview": "50 mg due volte/die; in duplice con SU: 50 mg/die.",
      "dose": "50 mg mattina e sera (max 100 mg/die). In duplice terapia con SU: 50 mg solo al mattino.",
      "timing": "Con o senza cibo.",
      "titration": "Non richiesta; adattare al rene e al regime di associazione.",
      "renal": {
        "text": "CrCl ≥50: schema usuale. IRC moderata/severa o ESRD: 50 mg/die; cautela in emodialisi per esperienza limitata.",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "CrCl ≥50: schema usuale. IRC moderata/severa o ESRD: 50 mg/die; cautela in emodialisi per esperienza limitata.",
        "defaultLevel": "standard",
        "dialysis": "50 mg/die; cautela in emodialisi per esperienza limitata.",
        "dialysisLevel": "adjust"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Anamnesi pancreatica/allergica e terapie che causano ipoglicemia.",
        "RCP: ALT/AST basali; non usare se epatopatia o ALT/AST >3×ULN."
      ],
      "followup": [
        "RCP: ALT/AST ogni 3 mesi nel primo anno, poi periodicamente; interrompere se ≥3×ULN persistenti/ittero.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia.",
        "Non raccomandato in NYHA IV; non usare in gravidanza/allattamento."
      ],
      "sources": [
        {
          "label": "EMA · RCP Galvus (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/galvus-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "Jalra",
        "Xiliarx",
        "vildagliptina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "saxagliptin",
      "brand": "Onglyza",
      "active": "Saxagliptin",
      "group": "DPP4",
      "strengths": "2,5 / 5 mg",
      "preview": "5 mg/die; 2,5 mg se GFR <45.",
      "dose": "5 mg/die; GFR <45 o IRC severa: 2,5 mg/die. Emodialisi: non raccomandato.",
      "timing": "Con o senza cibo; non dividere/tagliare.",
      "titration": "Non richiesta.",
      "renal": {
        "text": "GFR ≥45: 5 mg/die; <45: 2,5 mg/die. ESRD con emodialisi: non raccomandato.",
        "bands": [
          {
            "below": 45,
            "level": "adjust",
            "text": "GFR <45: 2,5 mg/die; emodialisi non raccomandata."
          }
        ],
        "metric": "eGFR",
        "defaultText": "5 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Anamnesi pancreatica/allergica e terapie che causano ipoglicemia.",
        "Storia di scompenso e funzione epatica."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente per adeguare la dose, ove necessario.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "Sorvegliare dispnea/edemi: cautela per rischio di ricovero per scompenso."
      ],
      "ci": [
        "Ipersensibilità o precedente grave reazione a qualsiasi DPP4-inibitore."
      ],
      "precautions": [
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia.",
        "Epatopatia severa: non raccomandato; induttori CYP3A4 possono ridurre efficacia."
      ],
      "sources": [
        {
          "label": "EMA · RCP Onglyza (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/onglyza-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "saxagliptina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "alogliptin",
      "brand": "Vipidia",
      "active": "Alogliptin",
      "group": "DPP4",
      "strengths": "6,25 / 12,5 / 25 mg",
      "preview": "25 mg/die; adattare alla CrCl.",
      "dose": "25 mg/die. CrCl 30–50 inclusi: 12,5 mg/die; <30/dialisi: 6,25 mg/die.",
      "timing": "Con o senza cibo; indipendente dalla seduta dialitica.",
      "titration": "Non richiesta.",
      "renal": {
        "text": "CrCl >50: 25 mg; 30–50 inclusi: 12,5 mg; <30/ESRD: 6,25 mg/die. Esperienza dialitica limitata, peritoneale non studiata.",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "CrCl >50: 25 mg; 30–50 inclusi: 12,5 mg; <30/ESRD: 6,25 mg/die. Esperienza dialitica limitata, peritoneale non studiata.",
        "defaultLevel": "standard",
        "dialysis": "6,25 mg/die, indipendente dalla seduta; esperienza limitata, peritoneale non studiata.",
        "dialysisLevel": "adjust"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Anamnesi pancreatica/allergica e terapie che causano ipoglicemia.",
        "Stato epatico e storia di scompenso."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente per adeguare la dose, ove necessario.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "Esami epatici se sintomi; rivalutare epatotossicità e dispnea/edemi."
      ],
      "ci": [
        "Ipersensibilità o precedente grave reazione a qualsiasi DPP4-inibitore."
      ],
      "precautions": [
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia.",
        "Cautela NYHA III–IV. Epatopatia severa: non raccomandato; gravidanza preferire evitare."
      ],
      "sources": [
        {
          "label": "EMA · RCP Vipidia (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/it/documents/product-information/vipidia-epar-product-information_it.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "alogliptina"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "pioglitazone",
      "brand": "Actos",
      "active": "Pioglitazone",
      "group": "Glitazoni",
      "strengths": "15 / 30 / 45 mg",
      "preview": "15–30 mg/die iniziali; max 45 mg/die.",
      "dose": "Iniziare 15 o 30 mg una volta/die, massimo 45 mg/die. Anziani: dose minima e incremento prudente.",
      "timing": "Con o senza cibo.",
      "titration": "Incremento graduale secondo risposta; nessun intervallo obbligatorio indicato.",
      "renal": {
        "text": "Nessun adattamento con CrCl >4 mL/min; non usare in dialisi (assenza dati).",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "Nessun adattamento con CrCl >4 mL/min; non usare in dialisi (assenza dati).",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "RCP: enzimi epatici in tutti; non iniziare se ALT >2,5×ULN o epatopatia.",
        "Valutare scompenso, rischio vescicale ed ematuria."
      ],
      "followup": [
        "RCP: rivalutare beneficio a 3–6 mesi, interrompere se risposta inadeguata. Peso/edemi e fegato periodicamente secondo giudizio clinico.",
        "ALT >3×ULN persistente o ittero: sospendere."
      ],
      "ci": [
        "Scompenso attuale/pregresso NYHA I–IV; epatopatia; chetoacidosi.",
        "Carcinoma vescicale attuale/pregresso o macroematuria non indagata; ipersensibilità."
      ],
      "precautions": [
        "Ritenzione idrica (specie con insulina/FANS), fratture ed edema maculare. Calo visivo: valutazione oculistica.",
        "Interazioni CYP2C8; ripresa ovulazione. Non usare in gravidanza/allattamento."
      ],
      "sources": [
        {
          "label": "EMA · RCP Actos (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/actos-epar-product-information_en.pdf"
        },
        {
          "label": "AEMPS · RCP Actos",
          "url": "https://cima.aemps.es/cima/dochtml/ft/00150001/FT_00150001.html"
        },
        {
          "label": "AIFA · Banca dati dei medicinali e RCP italiani",
          "url": "https://medicinali.aifa.gov.it/"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "pioglitazone generico"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "semaglutide-sc",
      "brand": "Ozempic",
      "active": "Semaglutide · sottocutanea",
      "group": "GLP1",
      "strengths": "0,25 / 0,5 / 1 / 2 mg per dose",
      "preview": "0,25 mg/settimana, poi 0,5; max 2 mg.",
      "dose": "0,25 mg/settimana ×4 settimane →0,5 mg. Eventuali 1 e 2 mg/settimana.",
      "timing": "Sottocute addome/coscia/braccio, con o senza pasti.",
      "titration": "Almeno 4 settimane prima di ogni incremento. 0,25 mg non è mantenimento.",
      "renal": {
        "text": "Nessun adattamento in insufficienza lieve–severa; esperienza limitata in ESRD.",
        "bands": [
          {
            "below": 15,
            "level": "caution",
            "text": "ESRD/valori molto bassi: esperienza limitata; valutazione individuale, nessun automatismo."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale; prevenire disidratazione.",
        "defaultLevel": "standard",
        "dialysis": "ESRD/dialisi: esperienza limitata; valutazione individuale e RCP.",
        "dialysisLevel": "caution"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "Retinopatia e NAION: perdita visiva improvvisa → valutazione urgente. Gastroparesi severa: non raccomandato.",
        "Non usare in gravidanza/allattamento; sospendere ≥2 mesi prima di gravidanza programmata."
      ],
      "sources": [
        {
          "label": "EMA · RCP Ozempic (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Penna settimanale",
      "route": "Sottocutanea",
      "aliases": [
        "semaglutide",
        "semaglutide iniettabile"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Recuperare entro 5 giorni; oltre saltare. Cambio giorno con intervallo >72 ore."
    },
    {
      "id": "semaglutide-orale",
      "brand": "Rybelsus",
      "active": "Semaglutide · orale",
      "group": "GLP1",
      "strengths": "Nuova formulazione: 1,5 / 4 / 9 mg; RCP EMA anche 25 / 50 mg",
      "preview": "1,5 mg/die ×1 mese →4 mg; aumenti successivi.",
      "dose": "Nuova formulazione: 1,5→4→9→25→50 mg/die; massimo EMA 50 mg. Una sola compressa, non sommare dosi. Disponibilità italiana 25/50 mg non verificata.",
      "timing": "Dopo digiuno ≥8 ore, con ≤120 mL acqua; attendere ≥30 minuti prima di cibo, bevande o altri farmaci orali.",
      "titration": "Ogni passaggio dopo ≥1 mese. Vecchie 3/7/14 mg corrispondono a nuove 1,5/4/9 mg: non mg-per-mg.",
      "renal": {
        "text": "Nessun adattamento in insufficienza lieve–severa; esperienza limitata in ESRD.",
        "bands": [
          {
            "below": 15,
            "level": "caution",
            "text": "ESRD/valori molto bassi: esperienza limitata; valutazione individuale, nessun automatismo."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale; prevenire disidratazione.",
        "defaultLevel": "standard",
        "dialysis": "ESRD/dialisi: esperienza limitata; valutazione individuale e RCP.",
        "dialysisLevel": "caution"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "Retinopatia/NAION e gastroparesi severa. Monitorare parametri tiroidei con levotiroxina e INR con cumarinici.",
        "Non usare in gravidanza/allattamento; sospendere ≥2 mesi prima di gravidanza."
      ],
      "sources": [
        {
          "label": "EMA · RCP Rybelsus (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/rybelsus-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Cambio formulazione Rybelsus",
          "url": "https://www.aifa.gov.it/-/niis-su-rybelsus-semaglutide-orale"
        },
        {
          "label": "AIFA · Nuovi dosaggi italiani",
          "url": "https://www.aifa.gov.it/en/-/diabete-mellito-2-nuove-posologie-semaglutide"
        }
      ],
      "form": "Compresse orali",
      "route": "Orale",
      "aliases": [
        "semaglutide orale",
        "3 7 14 mg"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Saltare la dose dimenticata; riprendere il giorno dopo."
    },
    {
      "id": "dulaglutide",
      "brand": "Trulicity",
      "active": "Dulaglutide",
      "group": "GLP1",
      "strengths": "0,75 / 1,5 / 3 / 4,5 mg",
      "preview": "0,75 mg mono; 1,5 mg in associazione; max 4,5 mg/settimana.",
      "dose": "Monoterapia: 0,75 mg/settimana. In associazione: 1,5 mg/settimana; eventuali 3 e 4,5 mg.",
      "timing": "Sottocute, con o senza pasti.",
      "titration": "Aumenti 1,5→3→4,5 mg distanziati ≥4 settimane.",
      "renal": {
        "text": "Nessun adattamento se eGFR ≥15; sotto 15 non raccomandato per esperienza molto limitata.",
        "bands": [
          {
            "below": 15,
            "level": "avoid",
            "text": "eGFR <15: non raccomandato."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "GI severa/gastroparesi: non raccomandato. Gravidanza: non raccomandato; non usare in allattamento."
      ],
      "sources": [
        {
          "label": "EMA · RCP Trulicity (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/trulicity-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Penna settimanale",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Recuperare se mancano ≥72 ore alla dose successiva, altrimenti saltare."
    },
    {
      "id": "liraglutide",
      "brand": "Victoza",
      "active": "Liraglutide",
      "group": "GLP1",
      "strengths": "6 mg/mL; dosi 0,6 / 1,2 / 1,8 mg",
      "preview": "0,6 mg/die →1,2; max 1,8 mg/die.",
      "dose": "0,6 mg/die iniziali →1,2 mg; eventualmente 1,8 mg/die (massimo).",
      "timing": "Sottocute, stesso orario preferibilmente, con o senza pasti.",
      "titration": "Almeno 1 settimana prima di ciascun aumento.",
      "renal": {
        "text": "Nessun adattamento renale lieve–severa; ESRD non raccomandata.",
        "bands": [
          {
            "below": 15,
            "level": "avoid",
            "text": "ESRD: non raccomandato; verificare lo stadio clinico."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "GI severa/gastroparesi e NYHA IV: non raccomandato; cautela patologia tiroidea.",
        "Non usare in gravidanza/allattamento; sorvegliare INR con cumarinici."
      ],
      "sources": [
        {
          "label": "EMA · RCP Victoza (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/victoza-epar-product-information_en.pdf"
        },
        {
          "label": "EMA · Cessazione Victoza",
          "url": "https://www.ema.europa.eu/en/medicines/human/shortages/victoza"
        }
      ],
      "form": "Penna giornaliera",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "ending",
      "statusNote": "EMA: cessazione commerciale in UE/SEE entro dicembre 2026. Non iniziare nuovi pazienti; pianificare alternativa per chi è già trattato.",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Recuperare entro 12 ore dall’orario abituale; oltre saltare."
    },
    {
      "id": "liraglutide-stada",
      "brand": "Liraglutide STADA",
      "active": "Liraglutide",
      "group": "GLP1",
      "strengths": "6 mg/mL; dosi 0,6 / 1,2 / 1,8 mg",
      "preview": "0,6 mg/die →1,2; max 1,8 mg/die.",
      "dose": "0,6 mg/die iniziali →1,2 mg; eventualmente 1,8 mg/die (massimo).",
      "timing": "Sottocute, stesso orario preferibilmente, con o senza pasti.",
      "titration": "Almeno 1 settimana prima di ciascun aumento.",
      "renal": {
        "text": "Nessun adattamento renale lieve–severa; ESRD non raccomandata.",
        "bands": [
          {
            "below": 15,
            "level": "avoid",
            "text": "ESRD: non raccomandato; verificare lo stadio clinico."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "GI severa/gastroparesi e NYHA IV: non raccomandato; cautela patologia tiroidea.",
        "Non usare in gravidanza/allattamento; sorvegliare INR con cumarinici."
      ],
      "sources": [
        {
          "label": "EMA · RCP Liraglutide Stada (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/liraglutide-stada-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Determina Pres 1365/2026",
          "url": "https://www.aifa.gov.it/documents/20142/4128001/Determina-Pres-1365-2026_LIRAGLUTIDE-STADA.pdf"
        }
      ],
      "form": "Penna giornaliera",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "authorized",
      "statusNote": "AIC UE e classificazione italiana C(nn) documentate. Avvenuta commercializzazione/rimborsabilità italiana non verificata.",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Recuperare entro 12 ore dall’orario abituale; oltre saltare."
    },
    {
      "id": "tirzepatide",
      "brand": "Mounjaro",
      "active": "Tirzepatide",
      "group": "GIP/GLP1",
      "strengths": "2,5 / 5 / 7,5 / 10 / 12,5 / 15 mg per dose",
      "preview": "2,5 mg/settimana ×4 →5; max 15 mg.",
      "dose": "2,5 mg/settimana ×4 settimane →5 mg. Mantenimento raccomandato: 5/10/15 mg; massimo 15 mg/settimana.",
      "timing": "Sottocute, con o senza pasti.",
      "titration": "Se necessario aumentare di 2,5 mg dopo ≥4 settimane alla dose corrente.",
      "renal": {
        "text": "Nessun adattamento, inclusa ESRD; esperienza in IRC severa/ESRD limitata, cautela.",
        "bands": [
          {
            "below": 30,
            "level": "caution",
            "text": "Nessun adattamento; esperienza severa/ESRD limitata, usare cautela."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun aggiustamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Nessun adattamento per ESRD; esperienza limitata, cautela.",
        "dialysisLevel": "caution"
      },
      "baseline": [
        "HbA1c, peso, rene/idratazione, co-terapie e anamnesi pancreatica/GI; verificare gravidanza e retinopatia."
      ],
      "followup": [
        "Checklist ambulatoriale: tollerabilità GI/idratazione ad ogni incremento, tecnica di assunzione e risposta glicemica a circa 3 mesi."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Pancreatite sospetta: sospendere; non riprendere se confermata. Disidratazione e disturbi GI: sorvegliare il rene.",
        "Valutare riduzione SU/insulina per ipoglicemie. Informare l’anestesista per rischio di aspirazione con anestesia/sedazione.",
        "Cautela GI severa/gastroparesi e retinopatia. Monitorare farmaci orali a stretto indice terapeutico.",
        "Gravidanza: non raccomandata, sospendere ≥1 mese prima. RCP UE aggiornato: allattamento valutabile individualmente."
      ],
      "sources": [
        {
          "label": "EMA · RCP Mounjaro (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/mounjaro-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Penna settimanale",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Recuperare entro 4 giorni; oltre saltare. Lasciare ≥3 giorni tra dosi."
    },
    {
      "id": "sitagliptin-metformina",
      "brand": "Janumet",
      "active": "Sitagliptin / metformina",
      "group": "Associazioni",
      "strengths": "50/850 · 50/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "Usuale: 1 compressa 2 volte/die, massimo sitagliptin 100 mg/die e metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR 45–59: metformina max 2.000 mg, sitagliptin 100 mg/die. GFR30–44: metformina max 1.000 e sitagliptin 50 mg/die: non usare lo schema BID usuale. <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Non usare per DM1/chetoacidosi. Sospendere se pancreatite sospetta; non riprendere se confermata.",
        "Sorvegliare reazioni cutanee/bollose e ipersensibilità. Ridurre eventualmente SU/insulina per ipoglicemia."
      ],
      "sources": [
        {
          "label": "EMA · RCP Janumet (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/it/documents/product-information/janumet-epar-product-information_it.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "sitagliptin",
        "metformina-ir"
      ]
    },
    {
      "id": "vildagliptin-metformina",
      "brand": "Eucreas",
      "active": "Vildagliptin / metformina",
      "group": "Associazioni",
      "strengths": "50/850 · 50/1.000 mg",
      "preview": "Usuale 1 compressa mattina e sera.",
      "dose": "Usuale: 1 compressa mattina e sera; massimo vildagliptin 100 mg/die, adattando metformina già tollerata.",
      "timing": "Con o subito dopo il pasto.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR 45–59 e 30–44: vildagliptin max 50 mg/die; metformina max 2.000 e 1.000 rispettivamente. BID usuale inadatto già sotto 60: componenti separati se necessario. <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "ALT/AST basali; non usare con epatopatia o ALT/AST >3×ULN."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "RCP: ALT/AST ogni 3 mesi nel primo anno, poi periodicamente; sospendere se ≥3×ULN persistente o ittero."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Pancreatite e lesioni bollose: rivalutare/sospendere secondo RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Eucreas (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/eucreas-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "vildagliptin",
        "metformina-ir"
      ]
    },
    {
      "id": "linagliptin-metformina",
      "brand": "Jentadueto",
      "active": "Linagliptin / metformina",
      "group": "Associazioni",
      "strengths": "2,5/850 · 2,5/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "1 compressa 2 volte/die; massimo linagliptin 5 mg e metformina 2.000 mg/die.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR45–59: metformina max 2.000 mg/die; 30–44: max 1.000. Nessun adattamento linagliptin. Sotto 45 lo schema BID eccede il limite di metformina; <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Pancreatite e pemfigoide bolloso: sospendere se sospetti."
      ],
      "sources": [
        {
          "label": "EMA · RCP Jentadueto (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/fr/documents/product-information/jentadueto-epar-product-information_fr.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "linagliptin",
        "metformina-ir"
      ]
    },
    {
      "id": "saxagliptin-metformina",
      "brand": "Komboglyze",
      "active": "Saxagliptin / metformina",
      "group": "Associazioni",
      "strengths": "2,5/850 · 2,5/1.000 mg",
      "preview": "Usuale 1 compressa due volte/die.",
      "dose": "Usuale: 1 compressa BID; saxagliptin 5 mg/die e metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR30–44: nuovo inizio non raccomandato; RCP consente specifica continuazione 2,5/850 o 2,5/1.000 UNA volta/die solo senza ulteriori rischi di acidosi e con stretto controllo. <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicato."
          },
          {
            "below": 45,
            "level": "avoid",
            "text": "GFR30–44: nuovo inizio non raccomandato.",
            "continueLevel": "adjust",
            "continueText": "Solo continuazione selezionata: 2,5/850 o2,5/1.000 una volta/die; paziente informato, assenza ulteriori rischi e stretto monitoraggio."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Schema usuale BID; a45–59 metformina massimo2.000 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Pregressa grave reazione a qualsiasi DPP4-inibitore."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Cautela per scompenso; sorvegliare dispnea/edemi. Pancreatite/pemfigoide. Induttori CYP3A4: possibile minore efficacia."
      ],
      "sources": [
        {
          "label": "EMA · RCP Komboglyze (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/komboglyze-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "saxagliptin",
        "metformina-ir"
      ]
    },
    {
      "id": "alogliptin-metformina",
      "brand": "Vipdomet",
      "active": "Alogliptin / metformina",
      "group": "Associazioni",
      "strengths": "12,5/850 · 12,5/1.000 mg",
      "preview": "Usuale 1 compressa due volte/die.",
      "dose": "Usuale: 1 compressa BID; massimo alogliptin 25 mg/die con metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "Tabella RCP GFR45–59 e 30–44: alogliptin massimo 12,5 mg/die; metformina max 2.000 e 1.000. La nota precisa derivazione da CrCl Cockcroft–Gault. BID usuale inadatto sotto 60; <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Precedenti gravi reazioni a DPP4-inibitori."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Pancreatite, reazioni bollose, epatotossicità; cautela scompenso. Verificare CrCl per il dosaggio di alogliptin."
      ],
      "sources": [
        {
          "label": "EMA · RCP Vipdomet (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/vipdomet-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "alogliptin",
        "metformina-ir"
      ]
    },
    {
      "id": "pioglitazone-metformina",
      "brand": "Competact",
      "active": "Pioglitazone / metformina",
      "group": "Associazioni",
      "strengths": "15/850 mg",
      "preview": "1 compressa due volte/die.",
      "dose": "1 compressa BID: pioglitazone 30 mg e metformina 1.700 mg/die.",
      "timing": "Con o subito dopo cibo.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR45–59: metformina massimo 2.000 mg/die; 30–44 massimo 1.000: schema BID usuale inadatto. <30 controindicata. Pioglitazone non elimina i limiti della metformina.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "RCP: fegato; scompenso, rischio vescicale/macroematuria."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "RCP: beneficio a 3–6 mesi, sospendere se inefficace; sorvegliare peso/edemi."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Scompenso attuale/pregresso; carcinoma vescicale attuale/pregresso o macroematuria non indagata."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Ritenzione idrica, fratture, edema maculare. Non usare in gravidanza/allattamento."
      ],
      "sources": [
        {
          "label": "EMA · RCP Competact (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/it/documents/product-information/competact-epar-product-information_it.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "pioglitazone",
        "metformina-ir"
      ]
    },
    {
      "id": "alogliptin-pioglitazone",
      "brand": "Incresync",
      "active": "Alogliptin / pioglitazone",
      "group": "Associazioni",
      "strengths": "12,5/30 · 25/30 · 25/45 mg",
      "preview": "1 compressa una volta al giorno.",
      "dose": "1 compressa/die in base alle dosi precedenti; massimo 25/45 mg/die. CrCl 30–50: 12,5/30 mg/die.",
      "timing": "Con o senza cibo.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "CrCl >50: nessun adattamento; 30–50 inclusi: 12,5/30 mg/die; <30/dialisi non raccomandato.",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "CrCl >50: nessun adattamento;30–50 inclusi:12,5/30 mg/die; <30/dialisi non raccomandato.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Funzione epatica, scompenso, rischio vescicale ed ematuria."
      ],
      "followup": [
        "RCP: rivalutare beneficio a 3–6 mesi; interrompere se insufficiente. Peso/edemi e dispnea; funzione renale/epatica.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; scompenso attuale/pregresso NYHA I–IV; epatopatia; chetoacidosi; carcinoma vescicale attuale/pregresso o macroematuria non indagata.",
        "Precedente grave reazione a qualsiasi DPP4-inibitore."
      ],
      "precautions": [
        "Pancreatite, ipersensibilità/lesioni bollose, ritenzione idrica, fratture ed edema maculare.",
        "Ridurre eventualmente SU/insulina; gravidanza/allattamento: verificare restrizioni del RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Incresync (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/incresync-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "alogliptin",
        "pioglitazone"
      ]
    },
    {
      "id": "pioglitazone-glimepiride",
      "brand": "Tandemact",
      "active": "Pioglitazone / glimepiride",
      "group": "Associazioni",
      "strengths": "30/2 · 30/4 mg",
      "preview": "1 compressa al primo pasto principale.",
      "dose": "1 compressa/die per sostituire i componenti già assunti. Se ipoglicemie, ridurre o tornare ai componenti separati.",
      "timing": "Subito prima o durante il primo pasto principale. Non saltare pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "CrCl <30 mL/min controindicato; non applicare la soglia direttamente all’eGFR.",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "CrCl <30 mL/min controindicato; non applicare la soglia direttamente all’eGFR.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Fegato, scompenso/rischio vescicale; regolarità pasti e rischio ipoglicemico."
      ],
      "followup": [
        "RCP: rivalutare beneficio a 3–6 mesi. Controllare glicemie, ipoglicemie, peso/edemi ed esami epatici."
      ],
      "ci": [
        "Ipersensibilità; scompenso attuale/pregresso NYHA I–IV; epatopatia; chetoacidosi; carcinoma vescicale attuale/pregresso o macroematuria non indagata.",
        "DM1/coma; CrCl<30; gravidanza/allattamento; ipersensibilità a sulfoniluree/sulfonamidi."
      ],
      "precautions": [
        "Ipoglicemia anche protratta/recidivante, soprattutto digiuno/anziano.",
        "Ritenzione idrica, fratture, edema maculare; verificare interazioni dei componenti."
      ],
      "sources": [
        {
          "label": "EMA · RCP Tandemact (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/tandemact-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Banca dati dei medicinali e RCP italiani",
          "url": "https://medicinali.aifa.gov.it/"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "pioglitazone",
        "glimepiride"
      ]
    },
    {
      "id": "dapagliflozin-metformina",
      "brand": "Xigduo",
      "active": "Dapagliflozin / metformina",
      "group": "Associazioni",
      "strengths": "5/850 · 5/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "1 compressa BID: dapagliflozin 10 mg/die, metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR45–59: metformina max 2.000 mg/die; 30–44 max 1.000; dapagliflozin 10 mg/die in entrambe le fasce. Il rapporto fisso usuale BID non è adatto sotto 45: componenti separati. <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Xigduo (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/xigduo-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "dapagliflozin",
        "metformina-ir"
      ]
    },
    {
      "id": "empagliflozin-metformina",
      "brand": "Synjardy",
      "active": "Empagliflozin / metformina",
      "group": "Associazioni",
      "strengths": "5/850 · 5/1.000 · 12,5/850 · 12,5/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "1 compressa BID: empagliflozin 10 o 25 mg/die e metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "eGFR45–59: empag 10 mg/die e metformina max 2.000; 30–44 metformina max 1.000: fissa BID inadatta. Tabella RCP: sotto 60 nuovo inizio qualificato da CVD accertata. <30 controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "eGFR <30: controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "30–44: rapporto fisso usuale inadatto; componenti separati. Rispettare nota RCP sulla CVD accertata."
          },
          {
            "below": 60,
            "level": "caution",
            "text": "45–59: empag10 mg/die; metformina max2.000. Per nuovo inizio rispettare requisito RCP di CVD accertata.",
            "continueLevel": "adjust",
            "continueText": "45–59: empag10 mg/die, metformina max2.000; verificare formulazione."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Empag10 mg/die iniziali, fino25 se indicato; metformina alla dose tollerata.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Synjardy (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/synjardy-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "empagliflozin",
        "metformina-ir"
      ]
    },
    {
      "id": "canagliflozin-metformina",
      "brand": "Vokanamet",
      "active": "Canagliflozin / metformina",
      "group": "Associazioni",
      "strengths": "50/850 · 50/1.000 · 150/850 · 150/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "1 compressa BID: canagliflozin 100 o 300 mg/die, metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "eGFR45–59: non iniziare; se già tollerato massimo canagliflozin 100 mg/die e metformina 2.000. A30–44 non usare; sotto 30 controindicata. Non applicare i limiti di Invokana.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "eGFR <30: associazione controindicata."
          },
          {
            "below": 45,
            "level": "avoid",
            "text": "eGFR30–44: non usare Vokanamet."
          },
          {
            "below": 60,
            "level": "avoid",
            "text": "eGFR45–59: non iniziare.",
            "continueLevel": "adjust",
            "continueText": "eGFR45–59 in terapia tollerata: canagliflozin max100 mg/die, metformina max2.000."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Schema secondo dosi già tollerate; canagliflozin max300 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Piedi/amputazioni e diuretici dell’ansa: avvertenze specifiche del RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Vokanamet (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/vokanamet-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "canagliflozin",
        "metformina-ir"
      ]
    },
    {
      "id": "ertugliflozin-metformina",
      "brand": "Segluromet",
      "active": "Ertugliflozin / metformina",
      "group": "Associazioni",
      "strengths": "2,5/850 · 2,5/1.000 · 7,5/850 · 7,5/1.000 mg",
      "preview": "1 compressa due volte/die ai pasti.",
      "dose": "1 compressa BID: ertugliflozin 5 mg/die iniziali, fino 15 se indicato; metformina già tollerata.",
      "timing": "Ai pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR <45: non iniziare e interrompere se persistentemente sotto 45. A45–59 metformina max 2.000 mg/die. Sotto 30/ESRD/dialisi controindicata.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicata."
          },
          {
            "below": 45,
            "level": "avoid",
            "text": "GFR <45: non iniziare; interrompere se persistente."
          }
        ],
        "metric": "eGFR",
        "defaultText": "A45–59 metformina massimo2.000 mg/die; verificare dosi iniziali.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP."
      ],
      "sources": [
        {
          "label": "EMA · RCP Segluromet (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/es/documents/product-information/segluromet-epar-product-information_es.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "ertugliflozin",
        "metformina-ir"
      ]
    },
    {
      "id": "empagliflozin-linagliptin",
      "brand": "Glyxambi",
      "active": "Empagliflozin / linagliptin",
      "group": "Associazioni",
      "strengths": "10/5 · 25/5 mg",
      "preview": "10/5 mg/die; fino 25/5 se eGFR ≥60.",
      "dose": "10/5 mg una volta/die; fino 25/5 se necessario, tollerato ed eGFR ≥60.",
      "timing": "Con o senza cibo.",
      "titration": "Aumentare solo se necessario e compatibile col rene.",
      "renal": {
        "text": "eGFR/CrCl 30–59: massimo 10/5 mg/die. Nuovo inizio sotto 60 e continuazione sotto 45 qualificati nella tabella da DM2+CVD accertata. <30 non raccomandato; ESRD/dialisi non usare.",
        "bands": [
          {
            "below": 30,
            "level": "avoid",
            "text": "eGFR <30: non raccomandato."
          },
          {
            "below": 45,
            "level": "caution",
            "text": "30–44: solo10/5 mg/die e rispetto della nota RCP sulla CVD accertata."
          },
          {
            "below": 60,
            "level": "caution",
            "text": "45–59: massimo10/5; per nuovo inizio occorre CVD accertata.",
            "continueLevel": "adjust",
            "continueText": "45–59: massimo10/5 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "10/5 mg/die; fino25/5 se necessario e tollerato.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità ai componenti/eccipienti o ad altri SGLT2/DPP4-inibitori."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Pancreatite o pemfigoide: sospendere se sospetti."
      ],
      "sources": [
        {
          "label": "EMA · RCP Glyxambi (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/glyxambi-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "empagliflozin",
        "linagliptin"
      ]
    },
    {
      "id": "saxagliptin-dapagliflozin",
      "brand": "Qtern",
      "active": "Saxagliptin / dapagliflozin",
      "group": "Associazioni",
      "strengths": "5/10 mg",
      "preview": "1 compressa una volta al giorno.",
      "dose": "5/10 mg (1 compressa) al giorno.",
      "timing": "Con o senza cibo.",
      "titration": "Non richiesta; verificare appropriatezza dei singoli componenti.",
      "renal": {
        "text": "Non usare con GFR persistentemente <45 né ESRD; interrompere se scende stabilmente sotto 45. Non applicare il limite basso di Forxiga.",
        "bands": [
          {
            "below": 45,
            "level": "avoid",
            "text": "GFR <45: non usare se persistente; interrompere se stabilmente sotto45."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Dose fissa5/10 mg/die; verificare andamento renale.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi.",
        "Rischio di scompenso."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Grave reazione di ipersensibilità ai componenti o ad altri DPP4/SGLT2-inibitori."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Pancreatite/pemfigoide; cautela scompenso per saxagliptin. Epatopatia severa: non raccomandato."
      ],
      "sources": [
        {
          "label": "EMA · RCP Qtern (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/qtern-epar-product-information_en.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "saxagliptin",
        "dapagliflozin"
      ]
    },
    {
      "id": "ertugliflozin-sitagliptin",
      "brand": "Steglujan",
      "active": "Ertugliflozin / sitagliptin",
      "group": "Associazioni",
      "strengths": "5/100 · 15/100 mg",
      "preview": "5/100 mg/die; fino 15/100 mg/die.",
      "dose": "5/100 mg una volta/die; aumentare a 15/100 se necessario e tollerato.",
      "timing": "Al mattino, con o senza cibo.",
      "titration": "Secondo risposta e funzione renale.",
      "renal": {
        "text": "eGFR/CrCl<45: non iniziare; interrompere se persistentemente sotto 45. Non usare in IRC severa/ESRD/dialisi.",
        "bands": [
          {
            "below": 45,
            "level": "avoid",
            "text": "eGFR <45: nuovo inizio non raccomandato e interruzione se valore persistentemente sotto45."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Inizio5/100, possibile15/100 mg/die se necessario.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "avoid"
      },
      "baseline": [
        "Rene, pressione/volemia, diuretici, rischio di chetoacidosi e condizioni dei piedi."
      ],
      "followup": [
        "RCP: funzione renale prima dell’inizio e periodicamente, almeno annualmente ove specificato; rivalutare se perdite di liquidi.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità alla sostanza o agli eccipienti."
      ],
      "precautions": [
        "Chetoacidosi anche con glicemia <250 mg/dL: sospendere e valutare urgentemente i sintomi. Non usare nel DM1.",
        "Malattia acuta grave/chirurgia/digiuno o disidratazione: sospensione e ripresa secondo RCP. Sorvegliare micosi, infezioni urinarie complicate e sintomi perineali (Fournier).",
        "Valutare riduzione di SU/insulina se ipoglicemie; evitare in gravidanza/allattamento secondo RCP.",
        "Pancreatite, reazioni bollose e piedi: sorvegliare; epatopatia severa non raccomandata."
      ],
      "sources": [
        {
          "label": "EMA · RCP Steglujan (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/it/documents/product-information/steglujan-epar-product-information_it.pdf"
        },
        {
          "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
          "url": "https://www.aifa.gov.it/nota-100"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "ertugliflozin",
        "sitagliptin"
      ]
    },
    {
      "id": "glibenclamide-metformina",
      "brand": "Gliconorm",
      "active": "Glibenclamide / metformina",
      "group": "Associazioni",
      "strengths": "5/500 mg",
      "preview": "Generalmente 1–3 compresse/die, ai pasti.",
      "dose": "Generalmente 1–3 compresse/die, personalizzate secondo controllo metabolico; non mutuare massimi di altri marchi.",
      "timing": "Distribuire ai pasti principali; linea non garantisce due dosi uguali.",
      "titration": "Personalizzare senza superare il regime specifico e i limiti renali.",
      "renal": {
        "text": "GFR<30 controindicata. A30–44 metformina max 1.000 mg/die; a 45–59 max 2.000. Considerare separatamente rischio di ipoglicemia/glibenclamide e ulteriori controindicazioni del RCP.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicata."
          },
          {
            "below": 45,
            "level": "caution",
            "text": "Metformina max1.000 mg/die, iniziale metà; valutare rischio glibenclamide: non è un via libera alla combinazione."
          },
          {
            "below": 60,
            "level": "caution",
            "text": "Metformina max2.000 mg/die, iniziale metà; valutare rischio ipoglicemia e RCP specifico."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Regime specifico1–3 compresse/die; valutare rischio di ipoglicemia.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale.",
        "Regolarità pasti, rischio ipoglicemia e funzione epatica."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "Controllare ipoglicemie anche prolungate/recidivanti."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Gravidanza/allattamento; insufficienza surrenalica, digiuno/intervento e altre condizioni specifiche del RCP."
      ],
      "precautions": [
        "Rischio combinato di ipoglicemia e acidosi lattica. RCP specifico: contrasto, sospendere 48 ore prima e riprendere 48 ore dopo, con rene rivalutato.",
        "Verificare controindicazioni relative a diuretici/antipertensivi che alterano il rene. Cautela G6PD."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Gliconorm (documento 19/06/2025)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/972/farmaci/31995/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "metformina glibenclamide"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Associazione fissa per DM2. La dose qui descritta è di Gliconorm 5/500; altri marchi e rapporti richiedono il proprio RCP.",
      "components": [
        "glibenclamide",
        "metformina-ir"
      ]
    },
    {
      "id": "exenatide-ir",
      "brand": "Byetta",
      "active": "Exenatide · rilascio immediato",
      "group": "Archivio",
      "strengths": "Prodotto ritirato",
      "preview": "Voce storica · non per nuove prescrizioni.",
      "dose": "Non proposta per nuove prescrizioni nella versione 1.0.",
      "timing": "Riferirsi al RCP storico in caso di riconciliazione terapeutica.",
      "titration": "Non applicabile a nuovo inizio.",
      "renal": {
        "text": "Voce storica; non valutata per prescrizione corrente.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "Voce storica; non valutata per prescrizione corrente.",
        "defaultLevel": "archive",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "archive"
      },
      "baseline": [
        "Riconciliazione della terapia e verifica del prodotto effettivamente usato."
      ],
      "followup": [
        "Pianificare eventuale sostituzione secondo valutazione clinica."
      ],
      "ci": [
        "Consultare il RCP specifico storico; la voce non fornisce una scheda prescrittiva corrente."
      ],
      "precautions": [
        "Autorizzazione ritirata: il collegamento EMA documenta stato e motivazione."
      ],
      "sources": [
        {
          "label": "EMA · Stato autorizzativo Byetta",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/byetta"
        }
      ],
      "form": "Storico",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "historic",
      "statusNote": "AIC UE ritirata 01/01/2026 su richiesta del titolare per ragioni commerciali.",
      "verification": "Pagina EMA sullo stato autorizzativo consultata. Nessuna posologia corrente proposta.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "exenatide-lar",
      "brand": "Bydureon",
      "active": "Exenatide · rilascio prolungato",
      "group": "Archivio",
      "strengths": "Prodotto ritirato",
      "preview": "Voce storica · non per nuove prescrizioni.",
      "dose": "Non proposta per nuove prescrizioni nella versione 1.0.",
      "timing": "Riferirsi al RCP storico in caso di riconciliazione terapeutica.",
      "titration": "Non applicabile a nuovo inizio.",
      "renal": {
        "text": "Voce storica; non valutata per prescrizione corrente.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "Voce storica; non valutata per prescrizione corrente.",
        "defaultLevel": "archive",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "archive"
      },
      "baseline": [
        "Riconciliazione della terapia e verifica del prodotto effettivamente usato."
      ],
      "followup": [
        "Pianificare eventuale sostituzione secondo valutazione clinica."
      ],
      "ci": [
        "Consultare il RCP specifico storico; la voce non fornisce una scheda prescrittiva corrente."
      ],
      "precautions": [
        "Autorizzazione ritirata: il collegamento EMA documenta stato e motivazione."
      ],
      "sources": [
        {
          "label": "EMA · Stato autorizzativo Bydureon",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/bydureon"
        }
      ],
      "form": "Storico",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "historic",
      "statusNote": "AIC UE ritirata 01/01/2026 su richiesta del titolare per ragioni commerciali.",
      "verification": "Pagina EMA sullo stato autorizzativo consultata. Nessuna posologia corrente proposta.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "lixisenatide",
      "brand": "Lyxumia",
      "active": "Lixisenatide",
      "group": "Archivio",
      "strengths": "Prodotto ritirato",
      "preview": "Voce storica · non per nuove prescrizioni.",
      "dose": "Non proposta per nuove prescrizioni nella versione 1.0.",
      "timing": "Riferirsi al RCP storico in caso di riconciliazione terapeutica.",
      "titration": "Non applicabile a nuovo inizio.",
      "renal": {
        "text": "Voce storica; non valutata per prescrizione corrente.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "Voce storica; non valutata per prescrizione corrente.",
        "defaultLevel": "archive",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "archive"
      },
      "baseline": [
        "Riconciliazione della terapia e verifica del prodotto effettivamente usato."
      ],
      "followup": [
        "Pianificare eventuale sostituzione secondo valutazione clinica."
      ],
      "ci": [
        "Consultare il RCP specifico storico; la voce non fornisce una scheda prescrittiva corrente."
      ],
      "precautions": [
        "Autorizzazione ritirata: il collegamento EMA documenta stato e motivazione."
      ],
      "sources": [
        {
          "label": "EMA · Stato autorizzativo Lyxumia",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/lyxumia"
        }
      ],
      "form": "Storico",
      "route": "Sottocutanea",
      "aliases": [],
      "status": "historic",
      "statusNote": "AIC UE ritirata 18/12/2025 per ragioni commerciali.",
      "verification": "Pagina EMA sullo stato autorizzativo consultata. Nessuna posologia corrente proposta.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "nateglinide",
      "brand": "Starlix",
      "active": "Nateglinide",
      "group": "Archivio",
      "strengths": "Prodotto ritirato",
      "preview": "Voce storica · non per nuove prescrizioni.",
      "dose": "Non proposta per nuove prescrizioni nella versione 1.0.",
      "timing": "Riferirsi al RCP storico in caso di riconciliazione terapeutica.",
      "titration": "Non applicabile a nuovo inizio.",
      "renal": {
        "text": "Voce storica; non valutata per prescrizione corrente.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "Voce storica; non valutata per prescrizione corrente.",
        "defaultLevel": "archive",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "archive"
      },
      "baseline": [
        "Riconciliazione della terapia e verifica del prodotto effettivamente usato."
      ],
      "followup": [
        "Pianificare eventuale sostituzione secondo valutazione clinica."
      ],
      "ci": [
        "Consultare il RCP specifico storico; la voce non fornisce una scheda prescrittiva corrente."
      ],
      "precautions": [
        "Autorizzazione ritirata: il collegamento EMA documenta stato e motivazione."
      ],
      "sources": [
        {
          "label": "EMA · Stato autorizzativo Starlix",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/starlix"
        }
      ],
      "form": "Storico",
      "route": "Orale",
      "aliases": [],
      "status": "historic",
      "statusNote": "AIC UE ritirata 29/04/2022 per ragioni commerciali.",
      "verification": "Pagina EMA sullo stato autorizzativo consultata. Nessuna posologia corrente proposta.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "qtrilmet",
      "brand": "Qtrilmet",
      "active": "Metformina / saxagliptin / dapagliflozin",
      "group": "Archivio",
      "strengths": "Prodotto ritirato",
      "preview": "Voce storica · non per nuove prescrizioni.",
      "dose": "Non proposta per nuove prescrizioni nella versione 1.0.",
      "timing": "Riferirsi al RCP storico in caso di riconciliazione terapeutica.",
      "titration": "Non applicabile a nuovo inizio.",
      "renal": {
        "text": "Voce storica; non valutata per prescrizione corrente.",
        "bands": [],
        "metric": "eGFR",
        "defaultText": "Voce storica; non valutata per prescrizione corrente.",
        "defaultLevel": "archive",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "archive"
      },
      "baseline": [
        "Riconciliazione della terapia e verifica del prodotto effettivamente usato."
      ],
      "followup": [
        "Pianificare eventuale sostituzione secondo valutazione clinica."
      ],
      "ci": [
        "Consultare il RCP specifico storico; la voce non fornisce una scheda prescrittiva corrente."
      ],
      "precautions": [
        "Autorizzazione ritirata: il collegamento EMA documenta stato e motivazione."
      ],
      "sources": [
        {
          "label": "EMA · Stato autorizzativo Qtrilmet",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/qtrilmet"
        }
      ],
      "form": "Storico",
      "route": "Orale",
      "aliases": [],
      "status": "historic",
      "statusNote": "AIC UE ritirata 14/08/2020; mai commercializzato nell’UE.",
      "verification": "Pagina EMA sullo stato autorizzativo consultata. Nessuna posologia corrente proposta.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "metformina-rp",
      "brand": "Slowmet",
      "active": "Metformina · rilascio prolungato",
      "group": "Biguanidi",
      "strengths": "500 / 750 / 1.000 mg RP",
      "preview": "500 mg con cena; max 2.000 mg/die.",
      "dose": "500 mg/die iniziali; massimo 2.000 mg/die. Taglio 750 mg per già trattati: max 1.500 mg/die; 1.000 mg: max 2.000.",
      "timing": "Con cena; se 2.000 insieme insufficienti, considerare 1.000 mg BID con pasti. Compresse intere.",
      "titration": "+500 mg ogni 10–15 giorni secondo risposta e tollerabilità.",
      "renal": {
        "text": "GFR45–59: max 2.000 mg/die; 30–44:max 1.000,inizio non oltre metà. <30 controindicata. Massimo della formulazione RP2.000 mg/die (750 mg:max 1.500).",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "GFR30–44: max1.000 mg/die; iniziale non oltre500 mg/die."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "GFR45–59: max2.000 mg/die; iniziale non oltre1.000 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun ulteriore adattamento renale; max RP2.000 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Allattamento secondo RCP specifico."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Non trasferire il massimo 3 g/die della formulazione immediata alla RP."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Slowmet (documento 06/03/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/4055/farmaci/40629/stampati?ts=RCP"
        }
      ],
      "form": "Compresse RP",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "DM2 nell’adulto; verificare l’indicazione specifica italiana, inclusa intolleranza gastrointestinale alla metformina IR per Glucophage Unidie.",
      "components": []
    },
    {
      "id": "metformina-unidie",
      "brand": "Glucophage Unidie",
      "active": "Metformina · rilascio prolungato",
      "group": "Biguanidi",
      "strengths": "500 / 750 / 1.000 mg RP",
      "preview": "500 mg con cena; max 2.000 mg/die.",
      "dose": "500 mg/die iniziali; massimo 2.000 mg/die. Taglio 750 mg per già trattati: max 1.500 mg/die; 1.000 mg: max 2.000.",
      "timing": "Con cena; se 2.000 insieme insufficienti, considerare 1.000 mg BID con pasti. Compresse intere.",
      "titration": "+500 mg ogni 10–15 giorni secondo risposta e tollerabilità.",
      "renal": {
        "text": "GFR45–59: max 2.000 mg/die; 30–44:max 1.000,inizio non oltre metà. <30 controindicata. Massimo della formulazione RP2.000 mg/die (750 mg:max 1.500).",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "GFR30–44: max1.000 mg/die; iniziale non oltre500 mg/die."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "GFR45–59: max2.000 mg/die; iniziale non oltre1.000 mg/die."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Nessun ulteriore adattamento renale; max RP2.000 mg/die.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Allattamento secondo RCP specifico."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Non trasferire il massimo 3 g/die della formulazione immediata alla RP."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Glucophage Unidie (documento 09/10/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/794/farmaci/40628/stampati?ts=RCP"
        }
      ],
      "form": "Compresse RP",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "DM2 nell’adulto; verificare l’indicazione specifica italiana, inclusa intolleranza gastrointestinale alla metformina IR per Glucophage Unidie.",
      "components": []
    },
    {
      "id": "gliclazide-ir",
      "brand": "Gliclazide DOC",
      "active": "Gliclazide · rilascio immediato",
      "group": "Sulfoniluree",
      "strengths": "80 mg divisibili",
      "preview": "Dose media RCP160 mg/die, in 1–2 somministrazioni.",
      "dose": "Posologia media italiana: 160 mg/die (2 compresse), in 1–2 somministrazioni, individualizzata. Questo RCP non specifica dose iniziale e massimo numerico.",
      "timing": "Preferibilmente 30 minuti prima del pasto; con acqua, senza masticare.",
      "titration": "Adattamento individuale; ridurre in anziani, malnutriti e disfunzione renale. Intervallo non fissato.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità; insufficienza renale/epatica grave; diabete giovanile/chetoacidosi/precoma/coma; gravidanza/allattamento; trauma/infezione grave."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Gliclazide DOC80 (documento 10/06/2016)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/898/farmaci/36528/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "gliclazide80",
        "gliclazide IR"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "gliclazide-mr",
      "brand": "Diamicron",
      "active": "Gliclazide · rilascio modificato",
      "group": "Sulfoniluree",
      "strengths": "30 / 60 mg MR",
      "preview": "30 mg a colazione; massimo 120 mg/die.",
      "dose": "Iniziare 30 mg/die →60→90→120 mg/die (massimo).",
      "timing": "A colazione.30 mg intera; 60 mg divisibile in due 30 mg, non frantumare/masticare.",
      "titration": "Incrementi dopo ≥1 mese; già dopo 2 settimane solo se nessuna riduzione glicemica.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità/sulfoniluree-sulfamidici; DM1/chetoacidosi/precoma/coma; IRC/epatopatia grave; miconazolo; allattamento."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD.",
        "Evitare in gravidanza. Passaggio IR80≈MR30 mg solo con stretto controllo: non mg-per-mg."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Diamicron30/60MR (documento 07/04/2022)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/49/farmaci/23404/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "gliclazide MR",
        "gliclazide RP"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [],
      "missed": "Non raddoppiare la dose del giorno seguente."
    },
    {
      "id": "glimepiride",
      "brand": "Amaryl",
      "active": "Glimepiride",
      "group": "Sulfoniluree",
      "strengths": "2 / 3 / 4 mg divisibili (RCP consultato)",
      "preview": "1 mg/die iniziale; massimo 6 mg/die.",
      "dose": "1 mg/die iniziale; poi 2/3/4 mg secondo risposta, massimo 6 mg/die. Beneficio oltre 4 mg solo eccezionale.",
      "timing": "Unica dose poco prima/durante colazione abbondante o primo pasto principale.",
      "titration": "Aumenti a intervalli 1–2 settimane; utilizzare il taglio/divisibilità appropriato.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "RCP: controlli regolari glicemia/HbA1c, fegato ed emocromo (leucociti/piastrine)."
      ],
      "ci": [
        "Ipersensibilità a glimepiride/sulfoniluree/sulfonamidi; DM1/coma/chetoacidosi; grave malattia renale/epatica."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD.",
        "Non usare in gravidanza/allattamento. Non recuperare dimenticanze con dosi maggiori."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Amaryl (documento 30/01/2024)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/8055/farmaci/32845/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "Solosa"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "glipizide",
      "brand": "Minidiab",
      "active": "Glipizide",
      "group": "Sulfoniluree",
      "strengths": "5 mg divisibili",
      "preview": "2,5–5 mg/die iniziali; abituale 2,5–20 mg/die.",
      "dose": "Prima terapia: 2,5–5 mg/die; dose abituale 2,5–20 mg/die, frazionata in 2 o più somministrazioni secondo RCP italiano.",
      "timing": "Immediatamente prima dei pasti principali.",
      "titration": "Aumentare gradualmente secondo risposta; nessun intervallo obbligatorio nel RCP consultato.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità; DM insulinodipendente/chetoacidosi/precoma/coma; grave insufficienza renale/epatica; insufficienza surrenalica."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD.",
        "Gravidanza sconsigliata; allattamento: valutare sospensione farmaco o allattamento. Non trasferire il massimo 40 mg di RCP esteri."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Minidiab (documento 08/12/2017)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/40/farmaci/22410/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "gliquidone",
      "brand": "Glurenor",
      "active": "Gliquidone",
      "group": "Sulfoniluree",
      "strengths": "30 mg",
      "preview": "Usuale 30–90 mg/die, ai pasti principali.",
      "dose": "RCP italiano: 1–3 compresse/die (30–90 mg). Oltre 4 compresse(120 mg) generalmente nessun ulteriore beneficio.",
      "timing": "Ai pasti principali, secondo schema individuale.",
      "titration": "Secondo controlli metabolici; intervallo non specificato nel RCP italiano.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità/sulfoniluree; DM insulinodipendente/chetoacidosi/coma; grave compromissione renale/epatica; insufficienza surrenalica; gravidanza/allattamento."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD.",
        "Eliminazione biliare prevalente non equivale a idoneità in insufficienza renale grave."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Glurenor (documento 11/06/2016)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/608/farmaci/24080/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "glibenclamide",
      "brand": "Gliben",
      "active": "Glibenclamide",
      "group": "Sulfoniluree",
      "strengths": "5 mg",
      "preview": "2,5–5 mg/die iniziali, secondo RCP del prodotto.",
      "dose": "Generalmente 5 mg/die iniziali; nei mai trattati 2,5 mg. Fino 10 mg in unica dose; oltre, quota serale. Massimo numerico non esplicitato nel §4.2 consultato.",
      "timing": "30 minuti prima dei pasti; dose unica a colazione/pranzo se colazione esigua.",
      "titration": "Incrementi solo dopo rivalutazione clinica, mantenendo dose minima efficace.",
      "renal": {
        "text": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Insufficienza renale grave controindicata; il RCP non fornisce una soglia numerica unica. Dosi minime e monitoraggio nelle alterazioni renali.",
        "defaultLevel": "standard",
        "dialysis": "Insufficienza renale grave: controindicata secondo RCP; nessuna idoneità desumibile da questo filtro.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità; DM1/chetoacidosi/coma; grave disfunzione renale/epatica; insufficienza surrenalica; gravidanza/allattamento; bosentan."
      ],
      "precautions": [
        "Ipoglicemia anche grave/prolungata: rischio maggiore con digiuno, anzianità, malnutrizione, alcol e insufficienza renale/epatica.",
        "Verificare interazioni (antimicotici, FANS, beta-bloccanti); cautela deficit G6PD."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Gliben (documento 14/10/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/972/farmaci/22541/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "Daonil",
        "Euglucon",
        "gliburide"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "repaglinide",
      "brand": "Repaglinide Krka",
      "active": "Repaglinide",
      "group": "Glinidi",
      "strengths": "0,5 / 1 / 2 mg",
      "preview": "0,5 mg prima dei pasti; max 4 mg/dose e 16 mg/die.",
      "dose": "Inizio 0,5 mg prima dei pasti principali (1 mg se trasferimento da altro ipoglicemizzante); massimo 4 mg/dose e 16 mg/die.",
      "timing": "Di solito entro 15 minuti prima del pasto (intervallo 0–30 min). Saltare dose se salta il pasto.",
      "titration": "Ogni 1–2 settimane, con prudenza nel rene ridotto.",
      "renal": {
        "text": "Nessuna tabella numerica eGFR di riduzione; titolazione prudente nell’insufficienza renale e nei debilitati.",
        "bands": [],
        "metric": "qualitative",
        "defaultText": "Nessuna tabella numerica eGFR di riduzione; titolazione prudente nell’insufficienza renale e nei debilitati.",
        "defaultLevel": "standard",
        "dialysis": "Dati limitati: verificare RCP e valutazione specialistica; nessun automatismo.",
        "dialysisLevel": "unknown"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "Controlli glicemici/HbA1c e ricerca di ipoglicemie; rivalutare rene/fegato, dieta e terapie concomitanti."
      ],
      "ci": [
        "Ipersensibilità; DM1/chetoacidosi; grave epatopatia; gemfibrozil."
      ],
      "precautions": [
        "Ipoglicemia. Evitare clopidogrel; se indispensabile stretto controllo glicemico.",
        "Gravidanza/allattamento: sconsigliata; assenza studi sopra 75 anni."
      ],
      "sources": [
        {
          "label": "EMA · RCP Repaglinide Krka (§4.1–4.6)",
          "url": "https://www.ema.europa.eu/en/documents/product-information/repaglinide-krka-epar-product-information_en.pdf"
        },
        {
          "label": "EMA · NovoNorm (stessa sostanza, verificare prodotto)",
          "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/novonorm"
        },
        {
          "label": "AIFA · Banca dati dei medicinali e RCP italiani",
          "url": "https://medicinali.aifa.gov.it/"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "NovoNorm"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP EMA consultato nelle sezioni cliniche pertinenti; AIFA Nota 100 consultata per il perimetro italiano, non per la singola confezione.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "acarbosio",
      "brand": "Glucobay",
      "active": "Acarbosio",
      "group": "Alfa-glucosidasi",
      "strengths": "50 / 100 mg",
      "preview": "50 mg 3 volte/die; mantenimento 100 mg 3 volte/die.",
      "dose": "Inizio 50 mg 3 volte/die; mantenimento 100 mg 3 volte/die. Se necessario fino 200 mg 3 volte/die con attento controllo.",
      "timing": "All’inizio del pasto, intera con liquido o masticata con i primi bocconi.",
      "titration": "Aumenti dopo 4–8 settimane secondo risposta/tolleranza.",
      "renal": {
        "text": "CrCl <25 mL/min: controindicato. Non trasformare la soglia in eGFR.",
        "bands": [],
        "metric": "CrCl",
        "defaultText": "CrCl <25 mL/min: controindicato. Non trasformare la soglia in eGFR.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Rene/fegato e anamnesi intestinale; HbA1c e glicemia postprandiale."
      ],
      "followup": [
        "RCP: considerare transaminasi nei primi 6–12 mesi; ridurre/sospendere se aumento persistente.",
        "Risposta postprandiale e tollerabilità gastrointestinale."
      ],
      "ci": [
        "Ipersensibilità; CrCl<25; enteropatie/ostruzione o predisposizione, patologie aggravate dai gas, gastroresezione, grave epatopatia/cirrosi; gravidanza/allattamento; età<18."
      ],
      "precautions": [
        "Flatulenza/diarrea: possibile riduzione dose. Per ipoglicemia da co-terapie usare glucosio, non saccarosio.",
        "Verificare interazioni con colestiramina, adsorbenti/enzimi digestivi, digossina e neomicina."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Glucobay (documento 14/02/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/22/farmaci/26851/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [
        "acarbose",
        "Glicobase"
      ],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": []
    },
    {
      "id": "sitagliptin-metformina-rm",
      "brand": "Diesmit",
      "active": "Sitagliptin / metformina · rilascio modificato",
      "group": "Associazioni",
      "strengths": "50/500 · 50/1.000 · 100/1.000 mg RM",
      "preview": "Una somministrazione/die con pasti; max 100/2.000 mg.",
      "dose": "Max 100/2.000 mg/die. Se metformina 1.000: una 100/1.000; se 2.000: due 50/1.000 insieme; se 1.500: 50/500+50/1.000 insieme.",
      "timing": "Una volta/die con pasti, intere. Se due 50/1.000 insieme non tollerate, considerare una BID con pasti.",
      "titration": "Titolare i singoli componenti secondo risposta e tollerabilità; usare i monocomponenti se il rapporto fisso non consente le dosi richieste.",
      "renal": {
        "text": "GFR45–59: sitagliptin max 100 mg e metformina 2.000 mg/die; 30–44:sitagliptin 50 e metformina 1.000, inizio metformina≤500. <30 controindicata. Se rapporto fisso inadatto, componenti separati.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: associazione con metformina controindicata."
          },
          {
            "below": 45,
            "level": "adjust",
            "text": "La dose fissa usuale non consente un adattamento adeguato: valutare componenti separati."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Verificare dose di metformina già tollerata e limiti dei componenti.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "HbA1c/glicemia, terapie concomitanti e funzione renale."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica."
      ],
      "precautions": [
        "Disidratazione: sospendere temporaneamente. Contrasto iodato e chirurgia: sospensione/ripresa secondo RCP, con rene stabile e almeno 48 ore dopo.",
        "B12 se anemia/neuropatia o fattori di rischio; valutare alcol e interazioni che alterano la funzione renale.",
        "Pancreatite/pemfigoide e ipoglicemia con SU/insulina. Non trasferire schema Janumet IR; non passare da metformina>2.000 mg/die."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Diesmit (documento 27/10/2026)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/794/farmaci/49984/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "sitagliptin",
        "metformina-rp"
      ]
    },
    {
      "id": "glibomet",
      "brand": "Glibomet",
      "active": "Metformina / glibenclamide",
      "group": "Associazioni",
      "strengths": "400/2,5 · 400/5 mg",
      "preview": "Inizio 1 compressa ai 2 pasti principali; limiti diversi per rapporto.",
      "dose": "Entrambi: iniziare 1 compressa ai 2 pasti principali (anziani: 1/die).400/2,5: max 6 compresse/die; 400/5: max 3/die, salvo limiti renali più bassi.",
      "timing": "Con i pasti, senza masticare. La linea del 2,5 mg non garantisce dosi uguali.",
      "titration": "Incrementi graduali secondo risposta e tollerabilità, con visita e controlli.",
      "renal": {
        "text": "GFR45–59:max 4 compresse 400/2,5 oppure 2 compresse 400/5 al giorno.30–44:non iniziare; per continuazione rinviare a componenti separati/valutazione specialistica per discrepanza nel RCP. <30 controindicato.",
        "bands": [
          {
            "below": 30,
            "level": "contraindicated",
            "text": "GFR <30: controindicato."
          },
          {
            "below": 45,
            "level": "avoid",
            "text": "GFR30–44: non iniziare.",
            "continueLevel": "caution",
            "continueText": "Continuazione a30–44: tabella metformina e testo RCP non concordano; non proporre dose automatica. Componenti separati/valutazione specialistica."
          },
          {
            "below": 60,
            "level": "adjust",
            "text": "GFR45–59:max4 compresse400/2,5 oppure2 compresse400/5 al giorno."
          }
        ],
        "metric": "eGFR",
        "defaultText": "Applicare il limite della specifica formulazione; valutare rischio ipoglicemico.",
        "defaultLevel": "standard",
        "dialysis": "Non raccomandato / non usare in dialisi secondo il RCP.",
        "dialysisLevel": "contraindicated"
      },
      "baseline": [
        "Glicemia/HbA1c, rene/fegato, regolarità dei pasti, rischio ipoglicemia e interazioni."
      ],
      "followup": [
        "RCP: GFR almeno annuale; ogni 3–6 mesi in anziani/a rischio.",
        "Checklist ambulatoriale: risposta glicemica e tollerabilità; HbA1c dopo circa 3 mesi, secondo il piano individuale.",
        "Sorvegliare ipoglicemie prolungate e rischio di acidosi lattica."
      ],
      "ci": [
        "Ipersensibilità; acidosi metabolica/precoma; GFR <30; condizioni acute con danno renale o ipossia; insufficienza epatica, abuso/intossicazione alcolica.",
        "Scompenso NYHA I–IV; porfiria, miconazolo, gravidanza/allattamento e altre condizioni specifiche del RCP."
      ],
      "precautions": [
        "Sotto 45 il testo del RCP400/2,5 propone una continuazione che supera il massimo di metformina della tabella: non trasferirla automaticamente.",
        "Verificare sospensione contrasto/chirurgia e controindicazioni a diuretici/antipertensivi che alterano il rene; cautela G6PD."
      ],
      "sources": [
        {
          "label": "AIFA · RCP Glibomet (documento 03/02/2024)",
          "url": "https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/608/farmaci/26129/stampati?ts=RCP"
        }
      ],
      "form": "Compresse",
      "route": "Orale",
      "aliases": [],
      "status": "current",
      "statusNote": "",
      "verification": "RCP italiano scaricato direttamente da AIFA e letto nelle sezioni cliniche pertinenti.",
      "summary": "Trattamento del diabete tipo 2 nell’adulto, nel contesto delle indicazioni specifiche del RCP.",
      "components": [
        "metformina-ir",
        "glibenclamide"
      ]
    }
  ],
  "references": [
    {
      "label": "AIFA · Nota 100 (indicazioni e condizioni di rimborsabilità)",
      "url": "https://www.aifa.gov.it/nota-100"
    },
    {
      "label": "AIFA · Banca dati dei medicinali e RCP italiani",
      "url": "https://medicinali.aifa.gov.it/"
    },
    {
      "label": "AIFA · RCP e fogli illustrativi",
      "url": "https://www.aifa.gov.it/riassunto-caratteristiche-e-foglio-illustrativo"
    },
    {
      "label": "EMA · Ricerca medicinali e product information",
      "url": "https://www.ema.europa.eu/en/medicines"
    },
    {
      "label": "AIFA · Elenco storico AIC revocate (Diastabol e Diaborale)",
      "url": "https://www.aifa.gov.it/sites/default/files/aic_revocate_dal_2008.pdf"
    },
    {
      "label": "EMA · Avandia: autorizzazione non più valida",
      "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/avandia"
    },
    {
      "label": "EMA · Foundayo (stato della procedura)",
      "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/foundayo"
    }
  ],
  "followupNote": "Checklist ambulatoriale editoriale salvo i controlli espressamente indicati come richiesti/raccomandati dal RCP. Personalizzare tempi e accertamenti.",
  "scopeNote": "Prontuario per DM2 nell’adulto, centrato sulla pratica italiana e sui RCP nazionali o centralizzati UE, comprese le associazioni fisse non insuliniche documentate. Non è un elenco di ogni AIC, equivalente, confezione o medicinale nazionale degli altri Paesi.",
  "coverageNote": "Incluse biguanidi, sulfoniluree, glinidi, acarbosio, pioglitazone, DPP4, SGLT2, GLP1, GIP/GLP1 e combinazioni documentate. Marchi/formulazioni con regimi diversi hanno schede separate. I marchi alternativi sono termini di ricerca: la dose del prodotto di riferimento non si trasferisce automaticamente a ogni marchio.",
  "verificationNote": "RCP EMA consultati per i prodotti centralizzati; RCP nazionali scaricati direttamente da AIFA e letti per le formulazioni italiane. Le date indicate sono quelle dei documenti serviti, non garanzia di ultima revisione. Riscontrato un PDF Metfonorm obsoleto rispetto al referral: per metformina IR la scheda usa il RCP GlucophageAIFA2026. Una discrepanza interna Glibomet è segnalata nella scheda senza proporre dosi automatiche. La Nota100 non conferma disponibilità/rimborso di ogni confezione. Le sintesi non hanno una validazione clinica indipendente; verificare il RCP corrente prima della prescrizione.",
  "exclusions": [
    "Insuline e associazioni che le contengono (Xultophy, Suliqua): fuori dall’ambito richiesto.",
    "Byetta, Bydureon, Lyxumia, Starlix e Qtrilmet: archivio per AIC UE ritirata, visibile dalle impostazioni. Victoza: cessazione commerciale, avviso nella scheda.",
    "Fenformina e relative associazioni: revoca italiana, fuori dal catalogo corrente. Rosiglitazone e associazioni: sospensione UE, fuori dal catalogo corrente.",
    "Farmaci/associazioni esclusivamente extra-UE (es. imeglimina, DPP4 extra-UE, Trijardy XR): autorizzazione italiana/UE non documentata, nessuna scheda prescrittiva.",
    "Foundayo (orforglipron): pagina EMA con parere CHMP positivo; autorizzazione/RCP definitivo non documentati alla consultazione. Non incluso come terapia prescrivibile.",
    "Wegovy, Saxenda, Ablymico e altri marchi per sola obesità; Kayshild per MASH: non sono le formulazioni DM2 di questo prontuario.",
    "Nessuna associazione fissa italiana metformina/gliclazide documentata: non è stata creata per semplice combinabilità dei componenti.",
    "Miglitolo/Diastabol e gliciclamide/Diaborale: confezioni italiane decadute negli elenchi AIFA. Clorpropamide/Diabemide: revoca italiana2015. Non sono opzioni correnti del prontuario italiano."
  ]
};
