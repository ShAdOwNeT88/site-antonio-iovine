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
- `src/app/app.ts` compone la pagina nell'ordine: header, hero (revisione dei token, contatti, clienti), principles, method, projects, competences (con stack), services, contact; footer fuori da `<main>`.
- Nessun router: la navigazione è ad ancore (`#principi`, `#metodo`, `#progetti`, `#competenze`, `#servizi`, `#contatti`).
- `method.spec` in `content.ts` è un estratto letterale di questo file: se cambiano le righe citate va aggiornato (un test lo verifica).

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
- Registro impersonale verso il visitatore (né "tu" né "Lei"); prima persona per Antonio.

## Comandi
- `npm start` — sviluppo su http://localhost:4200
- `npm test -- --watch=false` — test
- `npm run build` — build in `dist/sito/browser`

## Definizione di "fatto"
- `npm test` e `npm run build` verdi, senza warning di budget
- Pagina verificata nel browser su desktop e mobile (menu a scomparsa sotto i 960px)
- Contenuti nuovi aggiunti in `content.ts`, non nei template
