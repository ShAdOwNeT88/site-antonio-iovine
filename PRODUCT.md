# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Due pubblici principali, con lo stesso peso:

- **Committenti diretti:** titolari, CTO e product manager di aziende, startup e PMI che valutano uno sviluppatore esterno per un'app Android, un MVP mobile + backend, la modernizzazione di una codebase legacy o un'integrazione AI su stack JVM.
- **Software house e team:** tech lead e agenzie che cercano un collaboratore esterno, o un affiancamento per far adottare l'AI a un team mobile/backend senza perdere qualità.

Situazione: di solito arrivano da un link condiviso (LinkedIn per primo). Vogliono capire in fretta se Antonio Iovine è credibile, cosa fa e come lavora, prima di decidere se scrivere. Leggono sia da desktop sia da mobile.

## Product Purpose

Sito personale one-page di Antonio Iovine, Software Engineer freelance Backend & Mobile (Java/Kotlin, Spring, Android, KMP/Flutter).

Successo, in quest'ordine:
1. **Credibilità prima di tutto.** Il sito è un biglietto da visita da linkare da LinkedIn e da altri canali. Funziona quando il visitatore esce convinto della competenza e del metodo.
2. **Il contatto viene dopo.** Una volta convinto, il visitatore trova WhatsApp, email e LinkedIn senza fatica. Nessuno dei tre canali è l'obiettivo primario da solo.

## Positioning

Messaggio centrale: *l'AI genera codice; l'esperienza decide cosa arriva agli utenti.* Si racconta a parole, per chi cerca un freelance anche senza essere tecnico: chi decide cosa, non cosa c'è nei file di specifica.

La differenza rispetto a un generico sviluppatore "AI-powered": app Android dal 2015 e, negli ultimi anni, backend in Kotlin e Java, uniti a un metodo spec-driven. Architettura, vincoli e definizione di "fatto" sono scritti prima del codice. Ogni output degli agenti AI si misura contro quelle specifiche, e ogni riga che va in produzione è validata personalmente da Antonio, che ne risponde.

Il codice del sito segue lo stesso metodo (piccolo, leggibile, testato, governato dal proprio `CLAUDE.md`), ma la pagina non lo mette in mostra.

## Operating Context

- I visitatori arrivano da LinkedIn, da link condivisi in conversazione, dai motori di ricerca e dalla ricerca basata su AI. Per questo il sito ha una build statica prerenderizzata, il JSON-LD schema.org `Person` e un `llms.txt` generato dai contenuti.
- Contano le anteprime dei link su social e app di messaggistica, perché il sito circola come link.
- Base ad Arpaia (Benevento) e lavoro da remoto, con partita IVA e clienti in tutta Italia: il sito non punta a un'area locale.

## Capabilities and Constraints

- Una sola pagina con navigazione ad ancore (`#metodo`, `#servizi`, `#progetti`, `#percorso`, `#competenze`, `#contatti`), senza router. Sezioni in quest'ordine: header, hero (nome, ruolo, ritratto, metodo di lavoro, clienti, presentazione e contatti), metodo (la revisione di una modifica), servizi, progetti, percorso, competenze (con stack), contatti; footer fuori da `<main>`.
- `src/app/content.ts` è l'unica fonte dei contenuti. I componenti non contengono testi propri oltre ai titoli di sezione.
- Angular 22 (standalone, signals, zoneless), build statica con prerendering, hosting su Cloudflare Workers con static assets. Nessun server Node in produzione.
- Nessuna nuova dipendenza npm senza motivazione esplicita; niente librerie UI o framework CSS.
- Il codice deve funzionare con il prerendering: niente `window`/`document` fuori da event listener o hook solo-browser.
- Link esterni con `target="_blank" rel="noopener"`.
- **Da decidere:** il dominio definitivo e l'immagine social 1200×630 (`og:image`). Canonical, `og:url`, sitemap e `url` nel JSON-LD li aspettano.

## Brand Commitments

- Nome: **Antonio Iovine** (nome completo Antonio Francesco Iovine, come su LinkedIn). Ruolo: "Software Engineer · Backend & Mobile".
- Tono: italiano, professionale, diretto, nessuna emoji. Affermazioni concrete e verificabili, niente superlativi da marketing.
- Nessun dato inventato: metriche, clienti, risultati o testimonianze compaiono solo se reali e forniti da Antonio.

## Evidence on Hand

- **Clienti** con logo in `public/clients/`: Aton, Develhope, Safehire.ai, Stadeo, Uniwhere, Urbnx.
- **Progetti** (dal profilo LinkedIn, in `content.ts`): Safehire.ai, Agreengento (Comune di Agrigento), Stadeo, Migreat, Sensitive File Detector, Urbnx, Uniwhere.
- **Stack** per area (Backend, Mobile, Testing, AI, DevOps) e "10+ anni di sviluppo software".
- **Ritratto** — La hero e la revisione del Metodo mostrano `public/antonio-hero.webp`, rielaborazione in bianco e nero dell’avatar originale `public/antonio.webp`.
- **Percorso professionale:** da LinkedIn (fornito da Antonio il 2026-12-18), in `career` dentro `content.ts`: Safehire.ai, Aton, Develhope (quattro ruoli), PwC Italy, Alter Ego Mobile Solutions. Esclusi l'assistenza PC part-time e il servizio civile.
- **Stack nel tempo:** `stackTimeline` in `content.ts`, anni ricavati dal percorso e dai progetti; ogni riga dice dove.
- **Regole da specifiche di clienti** (`regoleDaClienti` in `dati-da-compilare.json`): raccolte, ma non più mostrate nella pagina, perché parlano a chi scrive codice e non a chi cerca un freelance.
- **Casi studio con risultati:** disponibili, ma non ancora nel repository. Si usano solo quando Antonio fornisce i dati reali.
- **Assenti, da non inventare:** testimonianze di clienti, metriche o risultati numerici oltre a quelli sopra.

## Product Principles

1. **Spiegare il metodo a parole.** Chi legge deve capire chi decide e chi esegue, senza conoscere strumenti, file o gergo da sviluppatore.
2. **Credibilità tramite fatti verificabili.** Clienti reali, progetti reali, tecnologie precise; niente che non si possa sostenere.
3. **Lettura rapida per chi valuta.** Due pubblici diversi, tecnici e non, devono capire senza sforzo chi è, cosa fa, dove ha lavorato e come lavora.
4. **Il contatto è sempre a portata di mano, mai insistente.** Segue la credibilità e non la sostituisce.

## Accessibility & Inclusion

Accessibilità obbligatoria: HTML semantico, un solo `h1`, `aria-labelledby` sulle sezioni, testo alternativo sulle immagini, focus visibile, rispetto di `prefers-reduced-motion`. Verifica su desktop e mobile (menu a scomparsa sotto i 960px).
