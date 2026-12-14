# IAWeb Local Collector — IAWEB-LOCAL-001 v0.16.0

CLI privata per raccolta documentale preliminare. Compatibile con la scheda IAWEB-AUDIT-001 v1.0. Python 3.10+; nessuna dipendenza esterna per il motore. Non è un servizio web, un rilevatore di IA o un test di sicurezza invasivo.

## Avvio rapido, senza connessione

Da questa cartella:

```bash
python3 iaweb.py https://demo.example/ --html fixtures/demo.html \
  --image-file fixtures/baseline.jpg --image-file fixtures/no-exif.jpg \
  --out demo-output
```

Il sito e l'HTML del test sono fittizi, le immagini provengono dal precedente laboratorio IAWeb-LAB-001. L'URL è soltanto un'etichetta/base per i riferimenti; la modalità `--html` non apre socket e non risolve il DNS. La cartella di destinazione deve essere nuova.

## Uso locale su un documento pubblico

```bash
python3 iaweb.py https://www.example.org/ --out raccolta-01
python3 iaweb.py https://www.example.org/ --rdap --rdap-domain example.org \
  --crossref --language it --out raccolta-02
```

Sostituire l'URL di esempio con il percorso pubblico espressamente selezionato. Rispettare le condizioni di accesso del sito e le indicazioni sui crawler; nessuna scansione di massa. L'operatore sceglie il dominio registrato: senza `--rdap-domain` il programma interroga l'hostname esatto, che può essere un sottodominio non registrato. Non presume una corrispondenza tra nome di rete e fornitore hosting; un CDN o un proxy può nascondere l'origine.

`--rdap` invia il dominio e, se disponibile, l'IP della connessione a servizi RDAP trovati mediante i registri bootstrap ufficiali IANA. `--crossref` invia al massimo tre DOI estratti a Crossref, sequenzialmente e senza retry automatici. Sono opzioni esplicite: senza di esse il programma richiede soltanto il documento e gli eventuali redirect dello stesso hostname. `--image-file` può essere ripetuto fino a cinque volte: immagini locali, nessun download automatico di risorse della pagina. Non usare dati riservati o indirizzi con token nei percorsi.

`--language it|en|de|fr|es` configura la scheda e le annotazioni di base; le chiavi tecniche, le indicazioni di raccolta e gli errori del collector rimangono in inglese. In caso di errore nella raccolta HTML viene comunque scritto il rapporto parziale, se possibile; exit code 2. Gli errori delle opzioni facoltative sono espliciti in `errors` (non equivalgono a esito negativo sul sito); exit code 0 indica solo che HTML è stato acquisito e analizzato.

## Risultati

- `observations.json`: URL richiesto e finale, data UTC, stato HTTP, hash SHA-256 e dimensione del corpo; indirizzi risolti e indirizzo di connessione, verifica TLS con trust store locale, hash e date del certificato; presenza di header, segnali dichiarati di server/proxy. Titolo, lingua, conteggio heading, meta, canonical/hreflang, link potenzialmente societari o privacy, tipi/campi JSON-LD, anomalie di parsing, DOI candidati, immagini e attributi alt, eventuali esiti RDAP e Crossref. Non conserva il corpo HTML, cookie, contatti RDAP o valori dei campi societari JSON-LD. Non visita link, non interpreta JavaScript, non effettua verifiche di registri aziendali. Gli URL dei riferimenti HTML sono normalizzati e privati di query e frammenti: non sono la riproduzione esatta dell'attributo originale. Il parser non interpreta `<base>`, CSS, DOM dinamico o contenuti caricati successivamente; il confronto manuale con il documento originale rimane necessario.
- `audit-report.json`: rapporto compatibile con la scheda `IAWEB-AUDIT-001` del portale; riferimenti alle sezioni di observations.json e hash del file nel perimetro del rapporto. Tutti i 24 controlli restano **unknown/non verificato**, anche se sono presenti riscontri. La scheda può importare il JSON, consentire verifica manuale e poi esportare un rapporto con esiti e priorità. Non trasformare la copertura zero in una valutazione negativa del sito.

Aprire la scheda di audit del sito nella lingua desiderata, importare `audit-report.json` e conservare insieme `observations.json`. L'hash serve per rilevare modifiche al file, non autentica l'acquisizione o la data. Il motore non salva un WARC né uno screenshot: non è una catena di custodia forense.

## Cosa non dimostra

- L'assenza di `alt`, di una lingua HTML o la sintassi JSON-LD sono segnali circoscritti al documento, non un giudizio WCAG, SEO, Google o legale. L'HTML può essere diverso dal DOM renderizzato.
- La presenza di link di contatto/privacy o di campi `legalName`/`vatID` non prova identità, esattezza o applicabilità delle norme. Un DOI sintatticamente plausibile o restituito da Crossref non prova la pertinenza di una fonte; una mancata risposta non prova che sia falsa. La regex DOI è euristica, può perdere o includere caratteri in modo errato.
- L'ispezione JPEG/PNG riconosce marker e chunk candidati, non interpreta tutti i dati EXIF/IPTC, non valida CRC/strutture complete o firme C2PA e non prova l'origine artificiale. I file possono essere malformati. Nessun punteggio di rilevamento IA.

## Limiti tecnici e protezioni

Una pagina HTTP(S) alla volta, sole GET, porte standard 80/443, DNS e destinazioni pubbliche, rifiuto di credenziali/query/fragment, pinning dell'IP prima di aprire il socket e TLS con hostname/SNI originale. Niente proxy da variabili d'ambiente, cookie, login, POST, credenziali, richieste automatiche ai link o scansioni di porte. Al massimo 18 tentativi HTTP complessivi, massimo 2 redirect per richiesta, stesso hostname e nessun downgrade HTTPS. Nessun fallback automatico ad altri IP o host; un URL HTTP può essere richiesto inizialmente, ma si consiglia HTTPS. 2 MiB per documento/JSON, 8 MiB per immagine locale; timeout di DNS in un sottoprocesso e socket di 6 secondi, limite temporale durante la lettura del corpo. Non è un limite globale rigoroso contro ogni comportamento di rete (es. header a flusso lento). Non viene gestita la compressione HTTP. Non è progettato per essere esposto come endpoint: prima servirebbero sandbox, firewall di uscita, quote, timeout globali, gestione concorrente, privacy e audit di sicurezza indipendente.

La raccolta include comunque dati tecnici e possibili informazioni personali presenti in titoli o percorsi; rivedere e oscurare prima della condivisione. Su sistemi POSIX la nuova cartella e i file usano permessi restrittivi; verificare ACL/backup locali. Non pubblicare la cartella `tools` o i risultati privati. Il sito 11ty mantiene `src` come unico input e `_site` come output.

## Fonti metodologiche

- RFC 9224, bootstrap RDAP: https://www.rfc-editor.org/rfc/rfc9224.html
- IANA bootstrap: https://data.iana.org/rdap/ ; https://www.iana.org/assignments/rdap-dns ; https://www.iana.org/assignments/rdap-ipv4
- ICANN RDAP: https://www.icann.org/en/contracted-parties/registry-operators/resources/registration-data-access-protocol
- Crossref REST API: https://www.crossref.org/documentation/retrieve-metadata/rest-api/ ; https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/
- C2PA 2.5: https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html
- Protocollo IAWEB-AUDIT-001 v1.0 incluso nel portale.

## Test

```bash
python3 -m unittest -v test_iaweb
```

Test unitari e fixture locali; le simulazioni del trasporto non equivalgono a collaudi live. Lo schema è incluso in `report-schema.json` e la matrice in `controls.json`.
