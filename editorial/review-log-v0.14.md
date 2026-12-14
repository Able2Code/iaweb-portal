# Registro di revisione IAWeb v0.14 — 14 dicembre 2026

## Perimetro

Continuità con la v0.13: 350 temi, 1.750 localizzazioni. Tre nuovi approfondimenti in cinque lingue (`catalog-approval`, `ai-audit-sampling`, `ai-medical-references`), 15 guide, circa 7.225 parole nei nuovi campi editoriali, FAQ e sezioni con fonti. Totale 36 temi approfonditi, 180 guide ampliate, 1.570 schede base. Le tre guide italiane contano rispettivamente 639, 681 e 739 parole. Il registro contiene 253 fonti (+4). L'archivio dei provvedimenti e i testi base non sono stati modificati.

## Fonti consultate e limiti

- NIST AI 600-1, scheda ufficiale: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence . Titolo, DOI, anno e primo autore consultati; il profilo è una risorsa volontaria, non una legge.
- NIST SP 800-218 v1.1: https://csrc.nist.gov/pubs/sp/800/218/final . Scheda ufficiale, titolo, DOI, anno e primo autore. L'uso di una specifica versione nel laboratorio non attesta che sia la più recente.
- NIST SP 800-218A: https://csrc.nist.gov/pubs/sp/800/218/a/final . Scheda ufficiale, titolo, anno, DOI e primo autore.
- DOI Foundation: https://www.doi.org/the-identifier/what-is-a-doi/ e Crossref REST API https://www.crossref.org/documentation/retrieve-metadata/rest-api/ . Distinti identificazione persistente, disponibilità dei metadati e verifica sostanziale. Nessuna chiamata alle API effettuata dal laboratorio, che usa una copia locale di tre record.
- GPSR, art. 19: https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A02023R0988-20260529 . Verificato il testo HTML sulle informazioni obbligatorie nelle offerte a distanza; i cinque campi artificiali non costituiscono una checklist legale completa. Applicabilità e norme settoriali da accertare.
- ICMJE: https://www.icmje.org/recommendations/browse/manuscript-preparation/preparing-for-submission.html . Raccomandazioni editoriali sulla verifica delle citazioni e delle ritrattazioni, non legge universale.
- Walters & Wilder, 2023: https://pubmed.ncbi.nlm.nih.gov/37679503/ . Consultato l'abstract. SourceCheckup, 2025: https://pubmed.ncbi.nlm.nih.gov/40240349/ . Consultato l'abstract, distinta accuratezza bibliografica da capacità della fonte di sostenere un'affermazione. Nessuna nuova valutazione comparativa delle prestazioni dei modelli, nessun accesso a pazienti o dati sanitari.
- Non è stata svolta una revisione legale o linguistica indipendente delle 1.750 guide; non tutti i collegamenti esterni preesistenti sono stati verificati.

## Osservatorio: IAWEB-LAB-002 e IAWEB-LAB-003

### Citazioni (002)

Tre record NIST trascritti dalle schede ufficiali; 12 casi costruiti intenzionalmente. Il controllo di appartenenza del DOI al piccolo archivio accetta 10 casi, di cui 7 non pienamente corrispondenti (5 conflitti e 2 incompleti). Il controllo strutturato identifica 3 corrispondenze, 5 conflitti, 3 incompleti e 1 identificatore di prova assente dall'archivio locale. Confronto limitato a DOI, titolo, primo autore e anno. Non misura la diffusione di bibliografie inventate nel web o il tasso di allucinazioni dei modelli. Un identificatore non trovato non è prova di inesistenza, e un record corrispondente non certifica il contenuto.

### Cataloghi (003)

Quattro SKU artificiali e 12 casi costruiti. Il controllo dei cinque campi non nulli accetta 11 casi, di cui 9 non pienamente corrispondenti. Il confronto per chiave, tipo e valore dà 2 corrispondenze, 7 conflitti, 1 incompleto, 1 SKU non abbinato, 1 valore sorgente sconosciuto. Le categorie sono mutuamente esclusive, con precedenza per conflitti e campi mancanti; le segnalazioni non costituiscono un inventario di tutti i possibili difetti. Nessun prodotto o sito reale analizzato, nessuna stima della frequenza di errori IA.

Campionamento: formula ipergeometrica di probabilità di almeno un errore, verificata anche enumerando tutte le 120 combinazioni di 3 elementi fra 10 con 2 difettosi (64 combinazioni con almeno un errore). Per N=1000 e K=10, n=50 produce 40,2688707% e n=100 65,3072285%. Il calcolatore client-side usa log1p/expm1 e confronto razionale BigInt vicino ai confini numerici per trovare la dimensione minima del campione; a obiettivo 95%, N=1000, K=10, il campione minimo è 258. Il numero di errori è un'ipotesi fissa; controlli perfetti e campionamento casuale senza reinserimento. Non è un intervallo di confidenza, una stima della prevalenza o una garanzia legale. N massimo 1.000.000; obiettivo espresso in percentuale con al massimo due decimali. Dati del calcolatore locali al browser.

Entrambi i pacchetti sono stati estratti in directory temporanee e rieseguiti con Python 3; CSV/JSON rigenerati identici byte per byte ai risultati distribuiti. Le attese sono registrate nelle fixture prima dell'esecuzione; 24 esiti corrispondenti alle attese. Non è un test indipendente di generalizzazione. Nessuna libreria esterna necessaria.

## Verifiche tecniche eseguite

- Build offline pubblica e privata; test in entrambe le modalità. 1.861 HTML complessivi, 1.851 URL nella sitemap pubblica, sitemap vuota in modalità privata. Tutti i 1.851 percorsi HTML della v0.13 conservati. Dossier, articoli di base e archivio casi identici byte per byte.
- Verificati collegamenti interni, H1, canonical, hreflang, riferimenti, disponibilità dei file dei rapporti e collegamenti reciproci con le guide. I test strutturali non sono audit di accessibilità o revisione giuridica.
- Calcolatore verificato rispetto agli otto casi Python, agli stati limite e alle uguaglianze esatte; confronto numerico esplorativo su popolazioni fino a 100 per 13 obiettivi percentuali.
- Chromium con HTML e asset locali inseriti direttamente: 100 render (45 pagine a 320/390 px e 10 rapporti a 1440 px); 40 verifiche di interazione del calcolatore. Nessun overflow orizzontale a livello di pagina, errore JS o asset necessario mancante osservato; le tabelle possono scorrere nel proprio contenitore. Il tentativo di navigazione HTTPS con risposte locali intercettate è stato bloccato dall'ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`), quindi non è stato eseguito un test end-to-end HTTP.
- Nessun deploy remoto e nessun collaudo CLI Eleventy con dipendenze installate. Nessun avviso di anteprima o formula di non affiliazione reintrodotto. Configurazione di gestore, contatti e privacy ancora necessaria prima della pubblicazione effettiva.
