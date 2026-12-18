# CLAUDE.md — sito personale Antonio Iovine

## Contesto
Sito one-page di presentazione di un Software Engineer Backend & Mobile (Java/Kotlin, Spring, Android).
Messaggio centrale: l'AI genera codice, l'esperienza e le specifiche `.md` decidono cosa va in produzione.
Il sito stesso deve essere un esempio di quel metodo: codice piccolo, leggibile, testato.

## Stack
- Angular 22: componenti standalone, signals, zoneless, nuova control flow (`@if`, `@for`)
- Build statica con prerendering (`outputMode: "static"` in `angular.json`), nessun server Node in produzione
- SCSS globale in `src/styles.scss`, test con Vitest
- Hosting: Cloudflare Workers con static assets (`wrangler.toml`, `public/_headers`)

## Architettura
- `src/app/content.ts` è l'unica fonte dei contenuti. I componenti non contengono testi propri oltre a titoli di sezione.
- `src/app/sections/*.ts`: un componente per sezione, template inline, nessuna logica di business.
- `src/app/app.ts` compone la pagina nell'ordine: header, hero (titolo, chi sono con foto piccola, contatti, clienti), method (la revisione di una modifica), services, projects, career (solo se `career.items` non è vuoto), competences (con stack), contact; footer fuori da `<main>`.
- Nessun router: la navigazione è ad ancore (`#metodo`, `#servizi`, `#progetti`, `#percorso`, `#competenze`, `#contatti`).

## Design
- `PRODUCT.md` (pubblico, obiettivi, materiali disponibili) e `DESIGN.md` (design system) sono il riferimento per ogni modifica visiva o di contenuto.
- Il lavoro di design passa dalla skill `impeccable` (`.claude/skills/impeccable/`, comando `/impeccable`).
- Se una modifica cambia colori, tipografia, spaziature o componenti, aggiornare anche `DESIGN.md` e `.impeccable/design.json`.

## Regole
- Ogni componente: `ChangeDetectionStrategy.OnPush`, campi esposti al template `protected readonly`.
- Stili nel file globale con le variabili CSS di `:root`; niente librerie UI o CSS framework.
- Accessibilità obbligatoria: HTML semantico, un solo `h1`, `aria-labelledby` sulle sezioni, alt sulle immagini, focus visibile, rispetto di `prefers-reduced-motion`.
- Codice compatibile con il prerendering: niente accesso a `window`/`document` fuori da event listener o hook solo-browser.
- Link esterni con `target="_blank" rel="noopener"`.
- Nessuna nuova dipendenza npm senza motivazione esplicita.
- Tono dei testi: italiano, professionale, nessuna emoji, nessun dato inventato (metriche, clienti, risultati).
- Testi comprensibili da chi non è tecnico: il metodo si spiega a parole, senza citare file di regole o gergo da sviluppatore.
- Registro impersonale verso il visitatore (né "tu" né "Lei"); prima persona per Antonio.

## Comandi
- `npm start` — sviluppo su http://localhost:4200
- `npm test -- --watch=false` — test
- `npm run build` — build in `dist/sito/browser`

## Definizione di "fatto"
- `npm test` e `npm run build` verdi, senza warning di budget
- Pagina verificata nel browser su desktop e mobile (menu a scomparsa sotto i 960px)
- Contenuti nuovi aggiunti in `content.ts`, non nei template

## Documentazione

La [mappa della documentazione](docs/README.md) descrive come mantenere aggiornati i documenti in `docs/`.

- `docs/REQUIREMENTS.md` definisce il contratto funzionale corrente e `docs/TECHNICAL.md` descrive l'implementazione attuale. Entrambi descrivono lo stato presente, senza cronologie delle modifiche.
- `docs/DECISIONS.md` raccoglie le decisioni datate. Per superare una decisione aggiungere una nuova voce collegata alla precedente, senza riscriverla.
- `docs/research/` contiene le indagini datate che precedono la progettazione, con fatti verificati, proposte e questioni aperte. Aggiornare un'indagine solo finché una specifica non si basa su di essa.
- `docs/specs/` e `docs/plans/` conservano le specifiche accettate e i piani di implementazione. Sono documenti storici da lasciare invariati.

Dopo ogni modifica verificata, aggiornare i requisiti e la documentazione tecnica sostituendo le informazioni obsolete e registrare le scelte durature in `docs/DECISIONS.md`.
