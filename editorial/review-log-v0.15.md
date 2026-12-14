# IAWeb v0.15 — registro delle verifiche

Data editoriale: 14 dicembre 2026. Protocollo IAWEB-AUDIT-001 v1.0.

## Perimetro del rilascio

- 24 controlli in otto aree (tre controlli per area), criteri e interfaccia in italiano, inglese, tedesco, francese e spagnolo. Dieci nuove pagine (protocollo e scheda per lingua), integrate in homepage, Osservatorio, metodo e dieci guide correlate per lingua.
- Quattro esiti: non verificato, positivo rispetto al criterio esaminato, anomalia, non applicabile. Una nota di evidenza è necessaria per conteggiare un esito diverso da non verificato, ma non ne dimostra autenticità o sufficienza. La non applicabilità deve essere motivata; non sostituisce la mancanza di accesso. I controlli pubblici, documentali e autorizzati sono distinti; il livello dichiarato e, per i test autorizzati, il riferimento all'autorizzazione condizionano il riepilogo. La scheda non verifica permessi o evidenze reali.
- Copertura = (positivi + anomalie) / (24 − non applicabili), se il denominatore è positivo. Non è un indice di qualità o probabilità di origine IA. Priorità manuali, anomalie urgenti separate, priorità non assegnate e selezioni non supportate visibili. Comparabilità subordinata a versione, perimetro, applicabilità, campione, metodo e accesso omogenei.
- La scheda non effettua richieste verso l'indirizzo inserito e non salva i dati in localStorage. Elaborazione in memoria, salvataggio JSON e CSV via Blob, importazione locale del JSON con controllo di versione, struttura dei campi di input, ID univoci e ricalcolo degli esiti; riepiloghi importati non attendibili. Il CSV protegge i campi testuali con caratteri iniziali tipici delle formule tramite prefisso apostrofo e quoting; verificare comunque il comportamento del proprio foglio di calcolo. Il JSON conserva i dati originali.
- Matrice JSON, schema JSON Schema Draft 2020-12, cinque modelli CSV e un esempio JSON italiano interamente fittizio. Non è un audit di un sito reale. L'esempio ha 2 esiti positivi, 1 anomalia urgente, 1 non applicabile, 20 non verificati (di cui 2 selezionati ma non conteggiati): copertura 3/23, circa 13,04%.

## Fonti metodologiche

Ventisette riferimenti registrati per i controlli; 254 riferimenti nel registro generale (+1). Consultati i riferimenti pubblici principali; non effettuata verifica legale o normativa integrale delle singole traduzioni né attestazione di conformità.

- Direttiva 2000/31/CE, art. 5: obblighi informativi per i servizi pertinenti, con recepimento nazionale e ambito da accertare. https://eur-lex.europa.eu/eli/dir/2000/31/oj/eng
- Reg. (UE) 2024/1689, art. 50, testo consolidato: ruolo, tipo di contenuto, uso effettivo, obblighi ed eccezioni; nessuna inferenza da una semplice etichetta mancante. https://eur-lex.europa.eu/eli/reg/2024/1689
- Reg. (UE) 2016/679, artt. 5, 13 e 32: minimizzazione, informativa e sicurezza adeguata al rischio. https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/
- Reg. (UE) 2023/988, art. 19, consolidato 29 maggio 2026: informazioni sulle offerte a distanza nel perimetro del regolamento; considerare separatamente i regimi settoriali. https://eur-lex.europa.eu/eli/reg/2023/988/2026-05-29
- OWASP ASVS 5.0.0 (riferimento tecnico, non certificazione o obbligo universale). https://asvs.owasp.org/
- W3C WAI Easy Checks: i controlli preliminari sono parziali e non attestano conformità WCAG. https://www.w3.org/WAI/test-evaluate/preliminary/ (nuovo riferimento `wai-easy-checks`).
- Google Search Central, AI generativa e spam policies: distinguere uso IA da abuso su larga scala, e verifica tecnica da penalizzazione effettiva. https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/ ; https://developers.google.com/search/docs/essentials/spam-policies
- Ulteriori riferimenti per singolo controllo: C2PA, NIST, ePrivacy/EDPB, direttive consumatori, WCAG 2.2, NIST SSDF, Berkeley Protocol e documentazione Google. Sono riferimenti già registrati nella v0.14; non tutti sono stati riesaminati integralmente in questo rilascio.

## Test effettivamente eseguiti

- `node scripts/audit-assets.cjs`: genera la matrice localizzata, i modelli CSV, schema e esempio con la stessa logica del browser.
- `npm test` e `IAWEB_PRIVATE=1 npm test`: superati; include casi limite, autorizzazioni mancanti, evidenze mancanti, non applicabilità, priorità, import/export e protezione CSV, integrità riferimenti, collegamenti e corrispondenze tra lingue.
- `IAWEB_PRIVATE=1 npm run build:offline` seguito dalla verifica noindex e sitemap vuota; `npm run build:offline` pubblica con 1.871 HTML e 1.861 URL nella sitemap. Il pacchetto contiene la build pubblica.
- Confronto con ZIP v0.14: 1.861/1.861 percorsi HTML conservati; dieci nuove pagine. `articles.txt`, `deep-dives.txt`, versioni editoriali, inventario qualitativo, roadmap e archivio casi identici byte per byte. I template di alcune pagine precedenti aggiungono link al nuovo audit.
- JSON Schema Draft 2020-12 con validazione dell'esempio, parser CSV per ciascuno dei cinque modelli. Riproduzione di riepilogo, conteggi, CSV e validazione delle selezioni.
- Chromium tramite Playwright con HTML e asset locali inseriti nel documento, senza navigazione HTTP: 75 render (5 lingue × 3 larghezze 320/390/1440 × 5 pagine: home, Osservatorio, protocollo, scheda, metodo) senza overflow orizzontale o errori JS; cinque scenari end-to-end con esito senza evidenza, livello di accesso, priorità urgente, esportazione JSON/CSV, importazione valida e invalida, esempio fittizio e reset.
- La navigazione HTTP di prova è stata bloccata dal browser dell'ambiente (ERR_BLOCKED_BY_ADMINISTRATOR). Non è un test del deployment remoto, né una valutazione completa di accessibilità, sicurezza o compatibilità con tutti i browser. La CLI Eleventy con dipendenze NPM non è stata eseguita.

## Stato e limiti

350 temi, 1.750 guide (36 temi approfonditi, 180 guide ampliate; 1.570 schede sintetiche) invariati. Tre laboratori sperimentali originali invariati; protocollo e scheda sono uno strumento metodologico, non un quarto laboratorio. Nessun servizio di scansione, nessun audit di un sito esterno, nessun punteggio di rilevamento IA e nessun deploy. Gestore, contatti e privacy ancora da configurare. Verifica sostanziale delle fonti e traduzioni ancora non esaustiva. I campi di testo non devono contenere informazioni personali, segreti o credenziali; i report devono essere conservati e condivisi responsabilmente.
