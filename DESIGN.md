---
name: Antonio Iovine
description: Sito one-page di un Software Engineer Backend & Mobile; il metodo mostrato come revisione di token proposti dall'AI.
colors:
  paper: "#ffffff"
  tint: "#f5f6f8"
  ink: "#111418"
  ink-2: "#4a5059"
  ink-hover: "#2c3139"
  rule: "#dfe3e8"
  chip: "#eceff3"
  selection: "#d6dde6"
  ok: "#0a7d4f"
  ok-wash: "#e6f3ec"
  ok-line: "#a9d3bd"
  no: "#c62828"
  no-wash: "#fbeceb"
  no-line: "#eeb9b6"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  display-compact:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  name:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  subtitle:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.6
  small:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.6
  caption:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
  mono-code:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.75
  mono-label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.55
rounded:
  hairline: "2px"
  sm: "3px"
  md: "4px"
  token: "0.1em"
  round: "50%"
spacing:
  actions-gap: "0.625rem"
  gutter: "1.5rem"
  ledger-row: "1.75rem"
  row: "2rem"
  head-gap: "3rem"
  column-gap: "4rem"
  section-mobile: "4.5rem"
  section-bottom: "5.5rem"
  section: "6.5rem"
  header: "64px"
  ledger-label: "13rem"
  aside: "19rem"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.25rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.25rem"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-contact:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.45rem 0.9rem"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
  nav-link-current:
    textColor: "{colors.ink}"
  menu-toggle:
    textColor: "{colors.ink}"
    size: "44px"
  token-chip:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.token}"
    padding: "0 0.14em"
  token-chip-rejected:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no}"
  token-chip-approved:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok}"
  note-approved:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "0.875rem 1rem"
  note-rejected:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "0.875rem 1rem"
  review-mark-ok:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.paper}"
    rounded: "{rounded.round}"
    size: "22px"
  review-mark-no:
    backgroundColor: "{colors.no}"
    textColor: "{colors.paper}"
    rounded: "{rounded.round}"
    size: "22px"
  owner-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: "0.1rem 0.5rem"
  owner-chip-ai:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
  tool-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "0.15rem 0.5rem"
  spec-figure:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.md}"
    padding: "1rem 1.1rem 1.2rem"
  spec-line-quoted:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ink}"
  section-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    padding: "6.5rem 0 5.5rem"
---

# Design System: Antonio Iovine

## Overview

**Creative North Star: "Revisione dei token"**

Il metodo si vede, non si dichiara. La pagina è una revisione: l'AI propone, la specifica decide. Il titolo è composto da token in gettoni grigio chiaro; la riga che viola la specifica è barrata in rosso, quella che la rispetta resta in verde ed è l'`h1`. A margine, note di revisione con bordo pieno tinto spiegano la decisione. Tutto il resto del sito usa lo stesso registro: carta bianca, inchiostro quasi nero, filetti sottili, e le citazioni letterali del `CLAUDE.md` del sito come prova di ogni principio.

Il colore ha un lavoro solo. Verde significa approvato, rosso significa scartato; non esistono altre tinte d'accento e nessuna delle due viene usata per decorare. La gerarchia la fanno il peso tipografico (Schibsted Grotesk fino a 800) e i filetti, non il colore né la profondità: niente gradienti, aloni, ombre, sezioni scure. Il monospazio (JetBrains Mono) compare solo dove si cita o si etichetta materiale tecnico.

Anti-riferimenti confermati: il kit landing "AI-SaaS" (gradiente viola-azzurro, alone, statistiche gonfiate, card fluttuanti) e il costume da IDE (finestre di editor scure con i tre pallini). Il tono è quello di un documento di review ben tenuto: preciso, sobrio, verificabile.

**Key Characteristics:**
- Carta bianca (`paper`) e inchiostro quasi nero (`ink`); grigio di sezione (`tint`) solo come alternanza tenue, mai scuro.
- Verde (`ok`) e rosso (`no`) con funzione unica: approvato e scartato.
- Gettoni di token nel titolo, con cascata e barratura una sola volta al caricamento.
- Note di revisione a bordo pieno tinto, in monospazio, con segno di spunta o croce.
- Filetti di 1px (`rule`) e di 2px in inchiostro come struttura; angoli quasi vivi (2–4px).
- Monospazio solo per regole citate, cartellini di responsabilità, tag dello stack ed estratto del `CLAUDE.md`.

## Colors

Una carta neutra e fredda, un inchiostro quasi nero e due colori di giudizio che non fanno altro.

### Primary
- **Inchiostro** (#111418, `ink`): testo principale, titoli, pulsante principale pieno, contorni dei pulsanti secondari, filetti di 2px sopra passi, aree e contatti, anello di focus.
- **Inchiostro in hover** (#2c3139, `ink-hover`): solo lo stato hover del pulsante principale (anche nella pagina 404).

### Secondary
- **Approvato** (#0a7d4f, `ok`): testo della riga approvata, segno di spunta, etichetta delle note approvate. Con **Velo approvato** (#e6f3ec, `ok-wash`) come fondo di gettoni approvati, note approvate e righe citate dell'estratto, e **Filo approvato** (#a9d3bd, `ok-line`) come bordo delle note approvate, dei `code` al loro interno e del campione della legenda.

### Tertiary
- **Scartato** (#c62828, `no`): testo e barratura della riga scartata, segno a croce, etichetta delle note scartate. Con **Velo scartato** (#fbeceb, `no-wash`) come fondo dei gettoni e delle note scartate, e **Filo scartato** (#eeb9b6, `no-line`) come loro bordo.

### Neutral
- **Carta** (#ffffff, `paper`): sfondo della pagina, dell'header, dei pulsanti secondari, della figura dell'estratto e dei tag dello stack. È anche il `theme-color`.
- **Grigio sezione** (#f5f6f8, `tint`): sezioni alternate (Metodo, Competenze e stack).
- **Inchiostro secondario** (#4a5059, `ink-2`): paragrafi, didascalie, link di navigazione a riposo, cartellini del registro, footer, colore della scrollbar.
- **Filo** (#dfe3e8, `rule`): filetti tra righe, bordo dell'header dopo lo scroll, bordi della figura e dei tag dello stack.
- **Gettone** (#eceff3, `chip`): fondo dei gettoni proposti e del cartellino "Agente AI".
- **Selezione** (#d6dde6, `selection`): solo `::selection`.

### Named Rules
**La Regola del Giudizio.** Verde vuol dire approvato, rosso vuol dire scartato, e nient'altro. Ogni uso di `ok` o `no` deve commentare una decisione di revisione (riga di token, nota, segno, riga citata); un uso decorativo è un errore.

**La Regola della Carta.** Niente gradienti, aloni o sezioni scure. L'unica variazione di fondo tra sezioni è `tint`.

## Typography

**Display e testo:** Schibsted Grotesk (variabile 400–900, self-hosted, OFL), fallback system-ui, -apple-system, Segoe UI, Roboto. Un grotesk editoriale stretto, che a peso 800 con tracking negativo regge i token a scala display senza sembrare un prodotto SaaS.

**Mono:** JetBrains Mono (variabile 100–800, self-hosted, OFL), fallback ui-monospace, Cascadia Code, Consolas. Riservato al materiale tecnico citato o etichettato.

Entrambi i font sono in `public/fonts` in due sottoinsiemi (latin, latin-ext) con `font-display: swap`; i due file latin sono precaricati in `index.html`.

### Hierarchy
- **Display** (800, clamp(2.1rem, 4.4vw, 4.1rem), 1.12, -0.03em): solo le righe di token dell'hero. La riga scartata scende a max(0.62em, 1.5rem) peso 700, mai sotto 1.5rem.
- **Display compatto** (800, clamp(2rem, 6vw, 3rem), 1.1, -0.03em): solo l'`h1` della pagina 404.
- **Headline** (800, clamp(1.9rem, 3.2vw, 2.75rem), 1.1, -0.03em): `h2` di sezione e del blocco contatti.
- **Name** (800, 1.5rem, 1.2, -0.02em): il nome sotto il titolo nell'hero; il ruolo sotto è **Subtitle** (600, 1rem) in `ink-2`.
- **Title** (700, 1.25rem, 1.15, -0.02em): `h3` di principi, passi, progetti, aree e servizi.
- **Lead** (400, 1.125rem, 1.6): sottotitolo delle testate di sezione.
- **Body** (400, 1.0625rem, 1.6, misura 65ch nelle righe): testo corrente; anche brand dell'header (800).
- **Label** (600, 0.9375rem): link di navigazione, cartellini del registro, liste fatti.
- **Small** (600, 0.875rem): intestazione della fascia clienti; footer a 400.
- **Caption** (400, 0.8125rem): legenda dell'estratto.
- **Mono** (400, 0.8125rem, 1.55): corpo delle note di revisione e tag dello stack.
- **Mono code** (400, 0.8125rem, 1.75): estratto del `CLAUDE.md`.
- **Mono label** (700, 0.75rem): cartellini di responsabilità, didascalia dell'estratto, etichetta delle note (qui in maiuscolo con tracking 0.06em, dentro la nota e mai sopra un titolo).

### Named Rules
**La Regola del Monospazio.** JetBrains Mono compare solo per le regole citate (note), i cartellini di responsabilità (Persona / Agente AI), i tag dello stack e l'estratto del `CLAUDE.md`. Titoli, gettoni, testo corrente e pulsanti restano in Schibsted Grotesk.

**La Regola senza Occhiello.** Nessuna etichetta, occhiello o kicker sopra i titoli. Ogni sezione si apre direttamente con l'`h2`, al massimo seguito da un paragrafo Lead. Un solo `h1`: la riga approvata del titolo.

## Layout

- Contenitore `min(1200px, 100% - 3rem)`; header fisso alto 64px (`--header-h`) con `scroll-padding-top` di 64px + 1rem.
- Sezioni con padding 6.5rem sopra e 5.5rem sotto (4.5rem / 4rem sotto i 600px); testata di sezione larga al massimo 46rem con 3rem di distacco.
- Hero: griglia `1fr / 19rem` con gap 2rem 4rem (token a sinistra, note a destra); sotto, filetto `rule` e piede a due colonne (nome e testo a sinistra, azioni a destra); fascia clienti 3rem più in basso.
- Principi: righe `1fr / 19rem` separate da filetti, 2rem di padding verticale; la nota di prova sta nella colonna stretta, allineata alla colonna delle note dell'hero.
- Metodo: `1fr / 27rem`; passi in griglia 2×2 (gap 2.25rem 2.5rem) a sinistra, figura dell'estratto a destra.
- Registro (Progetti, Servizi): righe `13rem / 1fr` con gap 0.75rem 2.5rem e padding 1.75rem, filetto sopra ogni riga e sotto l'ultima.
- Competenze: due colonne (gap 2.5rem 4rem).
- Contatti: filetto di 2px in inchiostro, testo a sinistra e azioni a destra allineate in basso.
- **960px:** tutte le griglie a due colonne passano a una (hero, righe, metodo, piede dell'hero, contatti, aree); il piede dell'hero diventa nome, azioni, testo; le note dell'hero affiancate in due colonne sotto l'`h1`; compare il menu a scomparsa.
- **600px:** note, passi e registro a una colonna (il cartellino del registro diventa una riga in linea); note più compatte (0.75rem); azioni in griglia a due colonne con Email a tutta larghezza sopra WhatsApp e LinkedIn affiancati.

## Elevation & Depth

Il sistema è **piatto**: nessuna `box-shadow`, nessun `backdrop-filter`, nessun alone. La profondità si costruisce solo con filetti (1px `rule`, 2px `ink`), con l'alternanza `paper` / `tint` e con i fondi tinti delle note. L'header resta bianco pieno e guadagna solo un filetto inferiore dopo 8px di scroll.

### Named Rules
**La Regola del Foglio.** Niente ombre, gradienti, glow o sezioni scure. Se un elemento deve emergere, lo fanno peso, filetto o un fondo tinto con significato.

## Shapes

Angoli quasi vivi e coerenti: 4px su pulsanti, note, figura dell'estratto e pulsante Contatti dell'header; 3px sui piccoli cartellini (responsabilità, tag dello stack, `code` nelle note); 2px sull'anello di focus e sul campione della legenda; 0.1em sui gettoni, che scala con il titolo. Il cerchio (50%) è riservato ai segni di revisione (22px) e ai punti elenco dei risultati. Le note hanno sempre un bordo pieno di 1px su tutti i lati; la barratura della riga scartata è una linea di 0.07em a metà altezza.

### Named Rules
**La Regola del Bordo Pieno.** Le note tinte hanno il bordo su tutti e quattro i lati nel colore `-line` del loro giudizio; mai una barra laterale colorata su un solo lato.

## Components

### Buttons
Rettangoli decisi, inchiostro su carta.
- **Primary** (`.btn.btn-primary`): fondo `ink`, testo `paper`, peso 700, bordo 2px `ink`, raggio 4px, altezza minima 48px, padding 0.7rem 1.25rem. Hover `ink-hover` (fondo e bordo). È sempre e solo Email.
- **Secondary** (`.btn`): fondo `paper`, testo e bordo 2px `ink`; hover invertito (fondo `ink`, testo `paper`). WhatsApp e LinkedIn, alla pari, con una freccia SVG di 12px per il link esterno e testo `sr-only` "(si apre in una nuova scheda)".
- Active: abbassamento di 1px. Focus: anello globale di 3px `ink` con offset 3px. Nessuno stato disabled.
- **Link testuale** (`.link`): peso 700, sottolineatura 2px; "Parliamone" nei servizi, verso `#contatti`.

### Signature Component: Gettoni di revisione
Il titolo dell'hero come revisione (`.tokens`): tre righe divise in token, ciascuno un gettone (`.t`) con fondo `chip`, padding 0 0.14em, raggio 0.1em. La riga proposta resta in `ink`; la riga scartata (`del`, `aria-hidden`) ha gettoni in `no-wash`, testo `no` e barratura `no` che si traccia da sinistra; la riga approvata ha gettoni in `ok-wash` e testo `ok`. La riga proposta e quella approvata formano l'`h1`.

### Signature Component: Note di revisione
Commenti a margine (`.note`): fondo tinto, bordo pieno 1px, raggio 4px, padding 0.875rem 1rem, testo Mono in `ink`. Aprono con il segno (`app-review-mark`, cerchio di 22px pieno con spunta o croce SVG in `paper`) e un'etichetta Mono label maiuscola nel colore del giudizio. **Approvata** (`.note-ok`): `ok-wash` / `ok-line`; **Scartata** (`.note-no`): `no-wash` / `no-line`. Nei principi la nota approvata contiene la regola citata, con i tratti tra backtick resi come `code` su `paper` e bordo `ok-line`.

### Principi
Righe con filetto (`.row`): titolo e testo a sinistra, nota "Regola nel CLAUDE.md" a destra. Ogni regola è una citazione letterale del `CLAUDE.md` del sito.

### Metodo
- **Passo** (`.step`): filetto superiore di 2px `ink`, titolo, cartellino di responsabilità, testo in `ink-2`.
- **Cartellino** (`.owner`): Mono label, bordo 1px `ink`, raggio 3px. "Persona" su `paper`; "Agente AI" su `chip` con bordo `chip`, così la differenza si legge senza colore di giudizio.
- **Estratto** (`.spec`): figura su `paper`, bordo 1px `rule`, raggio 4px; didascalia Mono label in `ink-2` sopra un filetto; `pre` Mono code focalizzabile; le righe citate nei principi hanno fondo `ok-wash`; legenda Caption con campione `ok-wash` / `ok-line`.

### Registro (Progetti, Servizi)
Righe (`.ledger-row`) con cartellino a sinistra in Label `ink-2` (anni in 700 `ink` con cifre tabulari; o destinatario del servizio) e contenuto a destra: titolo, testo, poi per i progetti la lista fatti (Stack, Temi) e per i servizi il link "Parliamone".

### Chips: tag dello stack
`.tools li`: Mono 0.8125rem, fondo `paper`, bordo 1px `rule`, raggio 3px, padding 0.15rem 0.5rem, gap 0.4rem. Usati nei progetti e nelle aree di competenza.

### Competenze
Aree (`.area`) con filetto superiore di 2px `ink`, titolo, testo (60ch) e tag dello stack.

### Navigation
Header fisso, bianco pieno, alto 64px; filetto `rule` dopo lo scroll (transizione 0.2s). Brand a sinistra (800, 1.0625rem); link in Label `ink-2`, hover `ink`; la sezione visibile riceve `aria-current="location"` e si mostra in `ink` con sottolineatura di 2px. "Contatti" è un pulsante a contorno di 2px (raggio 4px, hover invertito). Sotto i 960px i link diventano un pannello a tendina su `paper` con righe separate da filetti, aperto da un pulsante di 44px con `aria-expanded`; Esc chiude e riporta il focus sul pulsante, il clic su un link chiude.

### Contatti
Blocco con filetto superiore di 2px `ink`: `h2` Headline, testo, indirizzo email in grassetto `ink`, e le stesse tre azioni dell'hero (`app-contact-actions`, sempre Email, WhatsApp, LinkedIn in quest'ordine).

### Fascia clienti
"Hanno lavorato con me" in Small `ink-2`, poi loghi alti 32px (max 132px) in scala di grigi all'80% di opacità, a colori pieni in hover; i clienti senza logo come testo 700 `ink-2`.

### Footer
Fuori da `<main>`: filetto `rule`, Small 400 in `ink-2`, una riga con anno, nome, ruolo, luogo ed eventuale P.IVA.

### Motion
La revisione si svolge una sola volta al caricamento, con `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease`): ogni gettone entra (0.5s, opacità, 0.3em di salita, sfocatura da 6px) in cascata di 35ms a partire da 60ms; la barratura si traccia (0.4s, `scaleX` da sinistra) a +380ms; i gettoni approvati entrano a +300ms; le note appaiono a 0.55s (scartata) e 0.85s (approvata). Scroll morbido sulle ancore. Con `prefers-reduced-motion: reduce` animazioni e transizioni sono disattivate e si vede subito lo stato finale.

## Do's and Don'ts

### Do:
- **Do** usare `ok` (#0a7d4f) e `no` (#c62828), con i loro `-wash` e `-line`, solo per commentare una decisione approvata o scartata.
- **Do** aprire ogni sezione con l'`h2` (Headline, 800, -0.03em) senza nulla sopra.
- **Do** citare il `CLAUDE.md` del sito alla lettera nelle note dei principi e nell'estratto del metodo, ed evidenziare le righe citate in `ok-wash`; un test verifica l'allineamento.
- **Do** tenere Email come unico pulsante pieno `ink` e WhatsApp e LinkedIn come pulsanti secondari alla pari; ogni invito al contatto porta a `#contatti`.
- **Do** costruire la struttura con filetti (1px `rule`, 2px `ink`) e l'alternanza `paper` / `tint`.
- **Do** usare le variabili di `:root` (`--paper`, `--tint`, `--ink`, `--ink-2`, `--rule`, `--chip`, `--ok*`, `--no*`, `--sans`, `--mono`, `--ease`, `--header-h`) invece di valori scritti a mano.
- **Do** mantenere pulsanti alti almeno 48px, il toggle del menu a 44px, il focus a 3px `ink` e lo stato finale statico con `prefers-reduced-motion`.
- **Do** scrivere in registro impersonale verso il visitatore e in prima persona per Antonio.

### Don't:
- **Don't** usare gradienti, aloni, `box-shadow`, `backdrop-filter` o sezioni scure.
- **Don't** usare il verde o il rosso come decorazione, accento di marca o stato generico.
- **Don't** mettere occhielli, kicker o etichette sopra i titoli.
- **Don't** dare alle note una barra colorata su un solo lato: il bordo è sempre pieno.
- **Don't** usare JetBrains Mono per titoli, gettoni, testo corrente o pulsanti.
- **Don't** riprodurre il costume da IDE (finestra scura, tre pallini) né il kit landing AI (statistiche, card fluttuanti, pillole).
- **Don't** superare 4px di raggio su controlli e superfici.
