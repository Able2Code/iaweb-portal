# IAWeb.eu — portale 11ty v0.20

Osservatorio indipendente sulla trasparenza digitale. Portale informativo in italiano, inglese, tedesco, francese e spagnolo. Identità visiva originale ispirata al linguaggio grafico dei portali istituzionali.

## Avvio e deploy

Node.js 20+:

```bash
npm install
npm test
npm run build
npm run dev
```

Il sito viene generato in `_site/`. La build è pubblica per impostazione predefinita: guide indicizzabili, sitemap e nessun avviso di anteprima o controllo bloccante di approvazione. `npm run build:public` è un alias della build ordinaria. La modalità facoltativa `IAWEB_PRIVATE=1 npm run build` imposta noindex e una sitemap vuota; non costituisce un controllo di accesso.

Il pacchetto contiene già `_site/` generato con il renderer condiviso, senza dipendenze esterne. `npm run build:offline` lo rigenera. Per consultarlo in locale: `python3 -m http.server 8080 --directory _site`, poi http://localhost:8080/it/. I percorsi sono assoluti rispetto alla radice del dominio. Effettuare il deploy di `_site/` alla radice di iaweb.eu.

Il sito non pubblica nome né recapiti del gestore e non ha una pagina Contatti. Il testo della pagina Privacy è in `lib/privacy.cjs`: aggiornarlo se si aggiungono moduli, statistiche, recapiti o altri trattamenti.

## Stato editoriale al 14 dicembre 2026

- 350 temi distinti, 1.750 guide localizzate, 1.871 pagine HTML complessive e 1.861 URL nella sitemap pubblica con la configurazione attuale.
- Roadmap da 350 temi completata come prima stesura: 200 temi iniziali e 150 temi specialistici. Tutti i dieci dossier sono completi con 15 temi ciascuno. Le guide sono schede informative sintetiche, non ancora monografie né pareri giuridici.
- `editorial/roadmap-350.csv`: piano esteso, stato redazionale, fonti registrate e URL delle guide in italiano. `editorial/roadmap-200.csv` conserva il piano iniziale. Rigenerazione con `node scripts/roadmap.cjs`.
- `editorial/articles.txt`: fonte redazionale, una riga per lingua. Sintassi: `@id|categoria|idFonte,idFonte|slug` seguito da `lingua|titolo|introduzione|normativa|pratica|esempio|checklist~checklist`. Evitare `|` all'interno dei testi.
- `lib/sources.cjs`: registro dei riferimenti, con link EUR-Lex nella lingua selezionata dove disponibile. Le fonti nazionali e tecniche possono rimanere nella lingua originale. Ricerca e stesura assistite dall'IA; non tutti i link esterni e i dettagli di ciascuna traduzione sono stati verificati individualmente. La data è di aggiornamento editoriale e non certifica una revisione giuridica.
- Nessun avviso globale di anteprima. Intestazione e footer riportano l'avviso di identità (progetto indipendente e senza scopo di lucro, unico dominio, nessuna associazione con altri domini «iaweb»), definito in `lib/identity.cjs`. È mantenuta la breve attribuzione dell'uso dell'IA nelle guide e la distinzione tra informazione e consulenza giuridica. La revisione con IA non è una revisione umana indipendente. Non dichiarare patrocini, certificazioni o responsabilità editoriali umane non effettive.

## Novità v0.20 – Nuovo logo

- Logo «IAWeb» con lente digitale, fornito dal titolare del progetto e ridisegnato in vettoriale: `logo.svg` (testata), `logo-white.svg` (piè di pagina) e `favicon.svg` (solo icona) in `src/assets/`.

## Novità v0.19 – Nuovo stile

- Nuovi colori e componenti, nello stile generale dei portali pubblici europei e italiani: blu istituzionale, caratteri senza grazie di sistema, barra di navigazione blu, riquadri bianchi con ombra leggera, sezioni azzurro chiaro. Nessun logo, emblema o testo di altri enti è stato ripreso.
- Campo di ricerca delle guide nella testata di ogni pagina. Il termine cercato resta nel browser (frammento dell'URL) e non viene inviato al server, coerentemente con la pagina Privacy.

## Novità v0.18 – Rimozione dei contatti

- Rimossa la pagina Contatti nelle cinque lingue; riscritta la pagina Privacy. La precisazione che IAWeb non è un’autorità di vigilanza è ora nel metodo editoriale.

## Novità v0.17 – Avviso di identità, grafica e GitHub Pages

- Avviso di identità in cinque lingue nella barra superiore e nel footer di tutte le pagine.
- Nuova grafica: testata bianca, titoli con grazie (solo font di sistema), menu delle sezioni, aree tematiche in home e footer, favicon e pagina 404. Contenuti e URL invariati.
- Pubblicazione con GitHub Actions (`.github/workflows/pages.yml`): a ogni push su `main` esegue i test, genera `_site/` e lo pubblica su GitHub Pages con dominio iaweb.eu.

## Novità v0.15 – Protocollo di audit e scheda interattiva

- IAWEB-AUDIT-001 v1.0: 24 controlli in otto aree, documentati in cinque lingue. Protocollo `/it/observatory/website-audit/`, scheda `/it/observatory/audit-worksheet/` ed equivalenti EN/DE/FR/ES. Link da homepage, Osservatorio, metodo e guide collegate.
- Esiti separati (positivo, anomalia, non verificato, non applicabile), evidenze, priorità manuali, copertura e regole di accesso. La copertura non rappresenta qualità, conformità o probabilità di uso dell'IA. Nessuna scansione automatica e nessuna richiesta al sito indicato. I risultati sono dichiarazioni dell'operatore, non verifiche automatiche delle evidenze.
- Esportazione JSON e CSV, importazione locale del JSON con ricalcolo del riepilogo. Dati in memoria nel browser. Matrice in `src/assets/audit/controls.json`, schema `report-schema.json`, cinque modelli CSV e un esempio JSON fittizio; rigenerazione `node scripts/audit-assets.cjs` a partire da `editorial/audit-controls.txt`.
- 1.871 HTML, 1.861 URL nella sitemap, 1.861/1.861 percorsi precedenti conservati. Test pubblici e privati, schema e CSV, 75 render Chromium locali (cinque lingue, tre larghezze e cinque pagine) e cinque scenari interattivi completi superati. Nessun test HTTP effettivo o CLI Eleventy, nessun deploy. 254 fonti registrate; guide, inventario, roadmap, archivio e tre rapporti sperimentali invariati. Non eseguita una verifica legale o di accessibilità completa. Registro: `editorial/review-log-v0.15.md`.

## Novità v0.14 – Verifica delle citazioni, cataloghi e campionamento

- Tre temi ampliati in cinque lingue (15 guide), circa 7.225 parole aggiunte: approvazione cataloghi, campionamento e letteratura clinica. Totale 36 temi approfonditi, 180 guide ampliate, 1.570 schede iniziali; 253 fonti registrate.
- Nuovi rapporti IAWEB-LAB-002 e 003 nelle cinque lingue: 12 riferimenti di prova confrontati con tre record NIST ufficiali; 12 schede artificiali confrontate con quattro SKU fittizi. Dataset, attese, script e risultati CSV/JSON scaricabili. Per riprodurre, estrarre ogni ZIP ed eseguire `python reproduce.py` senza dipendenze o rete. Non sono benchmark di modelli, indagini su siti reali o stime di prevalenza.
- Calcolatore client-side della probabilità di trovare almeno un errore e della dimensione minima del campione, assumendo una popolazione finita, numero di errori ipotetico fisso e controllo perfetto. Verifiche numeriche, compresa uguaglianza al limite; nessuna trasmissione al server.
- 1.861 HTML e 1.851 URL nella sitemap; tutti i 1.851 percorsi HTML precedenti conservati. Build offline pubblica/privata, test strutturali, riproduzione dai due ZIP identica byte per byte, 100 render Chromium con asset locali e 40 controlli di interazione superati. Test HTTP effettivo e CLI Eleventy non eseguiti. Nessun deploy; configurazione legale e revisione esaustiva delle fonti e traduzioni ancora da completare. Archivio provvedimenti invariato. Registro: `editorial/review-log-v0.14.md`.

## Novità v0.13 – Osservatorio e quinto lotto di approfondimenti

- Otto argomenti ampliati nelle cinque lingue (40 guide): analisi dell'intero sito, notizie e autori inventati, verifica del gestore, DNS/RDAP e hosting, C2PA, EXIF, citazioni scientifiche e risultati commerciali SEO/Ads. Totale 33 temi approfonditi, 165 guide ampliate, 1.585 schede iniziali; 16.106 parole aggiunte nei campi editoriali. Le nuove guide italiane hanno 512–653 parole. 249 fonti registrate (+7).
- Sezione Osservatorio e rapporto sperimentale IAWEB-LAB-001 su quattro JPEG generati da un raster deterministico. Dati misurati (non statistiche di siti terzi), CSV/JSON, file di prova, script Python e ZIP scaricabili. Per riprodurre: `python src/assets/observatory/metadata-lab/reproduce.py` con Pillow 12.3.0. Il risultato è letto dal JSON durante la build; nessuna dipendenza Python nel sito statico.
- 1.851 HTML, 1.841 URL nella sitemap pubblica; tutti i 1.841 percorsi precedenti conservati. Build offline, test pubblici e privati e riproduzione del laboratorio superati; 115 render Chromium offline (55 pagine a 320/390 px e 5 a 1440 px), corretto overflow della homepage. Nessun deploy remoto o collaudo CLI Eleventy. Restano da configurare i dati legali e di contatto; revisione completa delle fonti e traduzioni non attestata. Archivio provvedimenti invariato. Registro: `editorial/review-log-v0.13.md`.

## Novità v0.12 – quarto lotto di approfondimenti

- Sette argomenti ampliati in cinque lingue (35 guide): Merchant Center (testi e immagini), pubblicità ingannevole, false certificazioni, licenze del software, servizi legali automatizzati e chatbot. Totale: 25 temi approfonditi, 125 guide ampliate, 1.625 schede iniziali. Circa 17.324 parole aggiunte nei campi editoriali; 624–789 parole nelle guide italiane del lotto.
- 242 riferimenti registrati (+15); approfondimenti su campi strutturati Google, metadati IPTC, CE e NANDO, licenze MIT/Apache/GPL/AGPL e legge 132/2025, art. 13.
- Archivio a dieci schede: impegni AGCM su DeepSeek, Mistral e NOVA AI; impegni Temu CPC; multa Temu DSA e successivo piano correttivo. Le azioni e la loro natura giuridica restano distinte.
- Tutti i 1.841 percorsi HTML conservati, 1.831 URL nella sitemap. Test pubblici e privati e build offline superati; 80 render Chromium offline (40 pagine a due larghezze, 320 e 390 px), corretti problemi di overflow delle pagine tedesche. Nessun deploy remoto, test CLI Eleventy o revisione integrale linguistica/giuridica. Registro: `editorial/review-log-v0.12.md`.

## Novità v0.11 – terzo lotto di approfondimenti

- Sette argomenti ampliati in cinque lingue (35 guide): responsabilità civile e penale in Italia, sanzioni commerciali, fotografie e accessori, falsi portfolio, copyright e privacy nei prompt. 18 temi approfonditi, 90 guide ampliate, 1.660 schede iniziali. 15.057 parole aggiunte nei campi redazionali; le nuove guide italiane contano 554–724 parole. Non è ancora raggiunto l'obiettivo orientativo di 800 parole per tutte le guide prioritarie.
- 227 riferimenti registrati (+9), inclusi articoli specifici della legge italiana 132/2025, sentenze CGUE C-300/21 e C-683/21 e provvedimenti delle autorità. Approfondite anche le sanzioni per inottemperanza e i rimedi del consumatore ex art. 27 del Codice del consumo.
- Tre nuovi casi: OpenAI (opposizione accolta dal Tribunale di Roma, 2026), Replika (opposizione indicata dal Garante) e accessiBe (ordine FTC del 2025). Stati procedurali espliciti, nessuna aggregazione di importi eterogenei. Link dalle guide alle schede archivio e viceversa. Sette casi complessivi; archivio non esaustivo.
- Tutti i 1.841 percorsi HTML della v0.10 conservati; testi base e precedenti approfondimenti invariati. Build pubblica e privata e test superati. Test Chromium offline su 40 pagine a larghezza 390 px, nessun overflow orizzontale o errore JS acquisito. Nessun deploy remoto, collaudo CLI Eleventy o revisione integrale linguistica/giuridica. Registro: `editorial/review-log-v0.11.md`.

## Novità v0.10 – secondo lotto di approfondimenti (storico)

- Sei temi ampliati in cinque lingue (30 pagine): sicurezza dei prodotti, allergeni e claim alimentari, mangimi, responsabilità delle agenzie, sicurezza web e rilevatori di testi IA. Totale 11 temi approfonditi, 55 guide estese; le altre 1.695 localizzazioni sono ancora schede iniziali.
- 15.454 parole aggiunte nei campi editoriali, comprese intestazioni e FAQ (conteggio approssimativo). Le sei nuove guide italiane contano fra 704 e 773 parole. I contenuti trattano condizioni di applicabilità, dati di catalogo, ruoli, controlli, incidenti e limiti dei metodi.
- Cinque nuovi riferimenti, totale 218: General Food Law, mangimi per particolari fini nutrizionali, registro UE dei claim, OWASP ASVS 5.0.0, linee guida EDPB 07/2020. Verifica delle principali disposizioni su testi ufficiali HTML e pagine/abstract pubblici; non lettura esaustiva degli standard, dei PDF o delle cinque traduzioni.
- Simulatore client-side nella guida `detectors`, raggiungibile anche dalla pagina della metodologia: prevalenza, richiamo, tasso di falsi positivi, quattro conteggi attesi e precisione delle segnalazioni. Non rileva contenuti e non invia dati. Precisione non definita se non ci sono segnalazioni. Test aritmetici e browser in cinque lingue.
- `editorial/deep-dive-versions.json` registra la versione di ampliamento di ogni guida; gli inventari distinguono i due lotti e le schede iniziali. `editorial/review-log-v0.10.md` documenta perimetro e limiti. Conservati tutti i 1.841 percorsi HTML precedenti; nessun avviso di anteprima o non affiliazione reintrodotto. L'archivio dei provvedimenti non è stato ampliato in questo lotto.
- Test pubblici e privati e build offline superati. Collaudo Chromium su 30 pagine, viewport 390 px, tramite HTML e asset locali incorporati. Nessun deploy remoto o collaudo CLI Eleventy. Configurazione di gestore, contatti e privacy ancora necessaria.

## Novità v0.9 – primo lotto di approfondimenti (storico)

- Cinque temi (recensioni false, schede prodotto, Google, testi di interesse pubblico e sanzioni AI Act) ampliati in tutte e cinque le lingue, per 25 pagine aggiornate. Le 350 guide di partenza e tutti gli URL esistenti sono conservati. Le schede non ancora ampliate non sono presentate come verificate in modo esaustivo.
- `editorial/deep-dives.txt`: file per le sezioni aggiuntive e le FAQ. Formato `@id-guida`, `#id-sezione|idFonte,idFonte` oppure `?id-faq|idFonte`, seguiti dalle cinque righe `lingua|titolo|paragrafo|paragrafo` (uno o più paragrafi). Parser rigoroso, escape HTML, indice con ancore e riferimenti per singola sezione.
- Aggiornamenti normativi: linee guida AGCM n. 32067 del 13 ottobre 2026 (pubblicazione 19 ottobre) e legge 34/2026, capo IV, senza confondere le regole specifiche per ristorazione e turismo con quelle generali. La guida sull’art. 99 distingue il regime SMC dell’art. 99(6a). Fonte UE sulle vendite aggiornata al testo consolidato del 31 luglio 2026. Consultati i testi ufficiali HTML e le comunicazioni delle autorità; non eseguita una verifica legale indipendente e non integralmente esaminati gli allegati PDF.
- Calcolatore client-side dei massimali dell’art. 99(3)-(6a), con categoria dimensionale da accertare separatamente. Non stima multe effettive; non comprende gli artt. 100 e 101. Nessuna trasmissione dei dati inseriti.
- Archivio: aggiunto il caso Clearview AI dell’autorità olandese (annuncio del 3 settembre 2024), con distinzione fra sanzione GDPR e ordini assistiti da penalità. La notizia ufficiale non attesta riscossione. Sono quattro i casi, incluso Trustpilot visualizzato nella pagina archivio.
- Inventario di qualità ampliato: parole di base e aggiunte, stato redazionale, priorità di controllo. Registro puntuale delle verifiche principali in `editorial/review-log-v0.9.md`. Le date editoriali non equivalgono a certificazioni giuridiche.
- Nessuna modifica alle impostazioni di indicizzazione, nessun deploy remoto. Restano da configurare gestore, privacy e contatti. Le traduzioni sono assistite da IA, non certificate.

## Novità v0.8 (storico)

- 58 argomenti nuovi e 290 guide localizzate rispetto alla v0.7. Completati i dossier lavoro e istruzione (10 nuovi temi), finanza (11), PA (11), media (13), audit e ricerca (13).
- Fonti registrate: 208; nuove fonti includono EUR-Lex (lavoro tramite piattaforme, MiFID II, antiriciclaggio, abusi di mercato, Data Act, open data, resilienza dei soggetti critici), Europass, Commissione europea, ESMA, IETF, NIST, OCSE e ACM SIGIR. Riferimenti principali confrontati con le fonti pubbliche, ma non tutte le affermazioni, traduzioni e fonti dell'intero portale sono state verificate individualmente.
- Aggiornato il riferimento all'AI Act consolidato e al calendario delle sezioni 1–3 del capitolo III; il SI RMF 2.0 pubblicato da NIST il 9 dicembre 2026 è identificato come bozza e non come standard definitivo.
- Le 292 guide precedenti (1.460 localizzazioni) sono state confrontate e risultano inalterate; tutti gli URL HTML precedenti sono conservati. L'archivio dei provvedimenti resta invariato; nessun avviso di anteprima o formula di non affiliazione reintrodotto.
- Inventario di qualità `editorial/quality-inventory.csv`: conteggio approssimativo delle parole di ciascuna guida, numero di fonti registrate e stato di verifica. Rigenerabile con `npm run editorial:inventory`. È uno strumento per stabilire le priorità della revisione, non una certificazione di qualità. Le guide italiane hanno una mediana di circa 122 parole nei campi di contenuto; vanno ampliate prima di presentarle come approfondimenti specialistici completi.
- Test strutturali pubblici e privati e build offline superati. Nessun deploy remoto. Restano da collaudare la CLI Eleventy con dipendenze disponibili, i link esterni, l'accessibilità e la qualità giuridica ed editoriale. Dati del gestore, contatti e privacy non ancora configurati.

## Novità v0.7 (storico)

- 36 temi aggiuntivi rispetto alla v0.6 (180 guide in cinque lingue). Completati i dossier «Sanità e servizi professionali», «E-commerce e settori specializzati» e «Indagini digitali e tracciabilità», ciascuno da 15 temi. I cinque dossier specialistici completi rappresentano 75 temi; i restanti contengono 17 temi redatti.
- E-commerce: identità dei venditori e tracciabilità, origine e composizione, EPREL, prodotti da costruzione e transizione normativa, classificazioni IP, multipack, abbonamenti, prezzi personalizzati, dark pattern, turismo, immobili, integratori e mangimi.
- Indagini: CDN, cronologia dei domini, archivi web, formato WARC, DOM renderizzato, hash, OCR, video, timestamp, omonimie, analisi linguistica, indipendenza delle fonti e minimizzazione. Il protocollo Berkeley e NIST IR 8387 sono riferimenti metodologici, non garanzie di ammissibilità delle prove. Nessun servizio di scansione implementato.
- Professioni: riferimenti clinici inventati, contratti, contabilità, fiscalità, perizie, dimensionamento, capitolati, segreto professionale, copertura assicurativa e approvazione sostanziale delle bozze.
- Registro ampliato a 189 fonti (+26); fonti principali del lotto confrontate con testi EUR-Lex, documentazione Commissione europea, IEC, ISO, ICANN, IETF, Library of Congress, NIST, Berkeley e record PubMed. Non sono stati verificati esaustivamente tutti i singoli collegamenti e tutte le traduzioni. La consultazione delle schede pubbliche IEC e ISO non equivale alla consultazione integrale degli standard a pagamento.
- Conservate le 256 guide originarie e tutte le precedenti localizzazioni; nessun avviso di non affiliazione o anteprima aggiunto. L'archivio dei provvedimenti rimane invariato. Verifiche strutturali pubbliche e private superate; il registry NPM non è raggiungibile (EAI_AGAIN), nessun deploy remoto.

## Novità v0.6 (storico)

- 24 temi aggiuntivi rispetto alla v0.5 (120 guide nelle cinque lingue). Completati i dossier «Agenti IA e automazione operativa» e «Ingegneria, governance tecnica e sicurezza avanzata», entrambi da 15 temi.
- Nuovi approfondimenti su strumenti autorizzati, output non attendibili, invii email, calendari, transazioni, isolamento multi-tenant, arresto, registri di esecuzione, browser, memoria e deleghe fra agenti. Nel secondo dossier: SBOM, controlli CI/CD, metriche, migrazioni, concorrenza, CSP, upload, contratti API, versioni dei modelli, RAG, sanitizzazione, dismissione e divulgazione coordinata delle vulnerabilità.
- Fonti aggiuntive OWASP 2026, NIST SSDF e profilo per l'IA generativa, Commissione europea (obblighi di notifica CRA). Verificate le date generali di applicazione del CRA e dell'articolo 14, senza estendere tali obblighi a ogni sito statico.
- Parser editoriale più rigoroso: rifiuta righe con numero di campi errato o campi vuoti. Test pubblici e privati superati. Rimangono da eseguire il collaudo della CLI Eleventy e la revisione esaustiva delle traduzioni e delle fonti esterne. Nessun deploy effettuato.

## Novità v0.5 (storico)

- 90 temi aggiuntivi rispetto alla v0.4 (450 guide nelle cinque lingue): 58 per completare la roadmap originaria, 32 per avviare i dossier specialistici.
- Completate le aree disinformazione e tutela dei cittadini, normative nazionali e procedure aziendali. Corretta l'indicazione della giurisdizione nelle guide nazionali.
- Dieci dossier da 15 temi ciascuno, navigabili da `/it/dossiers/` e dagli equivalenti nelle altre lingue. Sono pubblicate solo le guide redatte; le dieci categorie originarie restano intatte.
- Prime guide specialistiche: lavoro e scuola, medicina e professioni, credito e assicurazioni, pubblica amministrazione, agenti autonomi, sviluppo riproducibile, filiera e-commerce, indagini digitali, piattaforme e proprietà intellettuale, valutazione dei sistemi e statistiche.
- L'archivio dei provvedimenti comprende Trustpilot, Rytr (ordine revocato) e DoNotPay. I due casi FTC sono identificati come statunitensi e distinti dai provvedimenti UE.
- Aggiornati i riferimenti alle normative e agli standard per i nuovi argomenti. I riferimenti esterni e le cinque traduzioni non sono stati sottoposti a verifica esaustiva o revisione legale indipendente.

## Architettura e verifiche

Sorgenti comuni in `lib/`, asset locali in `src/assets/`; nessun tracker o dipendenza runtime del sito statico. Ricerca client-side per titolo e introduzione, filtri per area, link reciproci hreflang, canonical, metadati social, sitemap. Dieci aree tematiche attive, più dieci dossier specialistici completi come prima stesura.

`npm test` controlla ID, titoli per lingua, roadmap, riferimenti registrati, completezza dei campi, dossier e archivio, H1, link interni, corrispondenze tra lingue, direttive robots e sitemap. Test eseguiti sia in modalità pubblica che privata. Il renderer offline e questi test non equivalgono a una revisione legale, audit di accessibilità, verifica dei link esterni o test completo del deployment. La CLI Eleventy non è stata collaudata: il registry NPM non è raggiungibile (EAI_AGAIN). La build offline è stata eseguita con Node 22. Nessun deploy remoto eseguito.

## Evoluzione

Per i prossimi lotti mantenere fonti primarie e tecniche pertinenti, giurisdizione, data di aggiornamento, esempio ipotetico dichiarato, limiti e rimedi. Aggiornare le guide quando cambiano le norme. I provvedimenti reali devono indicare autorità, data, numero quando disponibile, importo e stato di eventuali ricorsi senza presumere l'esito.

Un futuro servizio PHP/Python dovrà distinguere evidenze documentali, indizi, limiti e aspetti non verificabili. DNS/RDAP/TLS/HTTP non dimostrano l'origine IA. C2PA consente verifiche di provenienza, non di veridicità. Per analisi URL: fetch isolato, timeout, limiti di dimensione e richieste, convalida dello schema, protezioni SSRF (DNS e redirect, reti private e metadata service), nessuna scansione invasiva senza autorizzazione, separazione dalle credenziali, tutela dei dati e conservazione minima. Il servizio non è ancora implementato.


## v0.16 — Raccolta documentale privata Python

Il motore locale è in `tools/iaweb-local/`, fuori dalla cartella pubblica. Il sito statico e i 24 criteri IAWEB-AUDIT-001 restano invariati. Vedi `tools/iaweb-local/README.md` per uso, limiti, test e formato dei risultati. Nessun endpoint o servizio pubblico è attivato.

```bash
python3 tools/iaweb-local/iaweb.py https://demo.example/ --html tools/iaweb-local/fixtures/demo.html --out demo-output
npm run test:collector
```
