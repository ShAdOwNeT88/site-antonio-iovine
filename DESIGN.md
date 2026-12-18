---
name: Antonio Iovine
description: Sito one-page di un Software Engineer Backend & Mobile; il metodo mostrato come revisione di token proposti dall'AI.
colors:
  paper: "#ffffff"
  tint: "#f7f6fb"
  ink: "#181335"
  ink-2: "#575170"
  rule: "#e1dfec"
  chip: "#efeef7"
  selection: "#ded8fd"
  accent: "#6035ff"
  accent-hover: "#4a22e0"
  logo-indigo: "#30189f"
  logo-cyan: "#18b6ff"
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
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.25rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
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
    textColor: "{colors.accent}"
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
  note-quote:
    backgroundColor: "{colors.tint}"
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
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
    rounded: "2px"
    padding: "0.35em 0.65em 0.4em"
  verdict-ok:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.6rem 0.25rem 0.3rem"
  verdict-no:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.6rem 0.25rem 0.3rem"
  section-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    padding: "6.5rem 0 5.5rem"
---

# Design System: Antonio Iovine

## Overview

**Creative North Star: "Revisione dei token"**

Il metodo si vede, non si dichiara. La pagina è una revisione: l'AI propone, la specifica decide. Il titolo è composto da token in gettoni grigio chiaro; la riga che viola la specifica è barrata in rosso, quella che la rispetta resta in verde ed è l'`h1`. A margine, note di revisione con bordo pieno tinto spiegano la decisione. Tutto il resto del sito usa lo stesso registro: carta bianca, inchiostro indaco notte, filetti sottili, e le citazioni letterali del `CLAUDE.md` del sito come prova di ogni principio.

La palette viene dal logo (`public/logo.svg`): l'inchiostro e i neutri sono l'indaco del logo, scurito o quasi bianco; il viola del logo è il colore delle azioni (Email, Contatti, link, voce di menu corrente) e non fa altro. Verde significa approvato, rosso significa scartato, e nessuno dei due viene usato per decorare. Il gradiente e il ciano vivono solo dentro il logo. La gerarchia la fanno il peso tipografico (Schibsted Grotesk fino a 800) e i filetti, non il colore né la profondità: niente gradienti, aloni, ombre, sezioni scure. Il monospazio (JetBrains Mono) compare solo dove si cita o si etichetta materiale tecnico.

Anti-riferimenti confermati: il kit landing "AI-SaaS" (gradiente viola-azzurro steso sulla pagina, alone, statistiche gonfiate, card fluttuanti; il viola del logo resta un colore pieno e solo sulle azioni) e il costume da IDE (finestre di editor scure con i tre pallini). Il tono è quello di un documento di review ben tenuto: preciso, sobrio, verificabile.

**Key Characteristics:**
- Carta bianca (`paper`) e inchiostro indaco notte (`ink`); sezioni alternate appena tinte d'indaco (`tint`), mai scure.
- Viola del logo (`accent`) solo per le azioni; il logo, con il suo gradiente e il ciano, nell'header, nel footer, nella 404, nelle icone e nell'immagine social.
- Verde (`ok`) e rosso (`no`) con funzione unica: approvato e scartato.
- Gettoni di token nel titolo, con cascata e barratura una sola volta al caricamento.
- Note di revisione a bordo pieno tinto, in monospazio, con segno di spunta o croce; le citazioni usano una nota neutra, senza segno né colore di giudizio.
- Filetti di 1px (`rule`) e di 2px in inchiostro come struttura; angoli quasi vivi (2–4px).
- Monospazio solo per regole citate, cartellini di responsabilità, tag dello stack ed estratto del `CLAUDE.md`.

## Colors

Una carta bianca, un inchiostro e dei neutri presi dall'indaco del logo, il viola del logo per le azioni e due colori di giudizio che non fanno altro.

### Primary
- **Inchiostro indaco** (#181335, `ink`): testo principale, titoli, contorni dei pulsanti secondari e loro hover pieno, filetti di 2px sopra passi, aree e contatti, anello di focus.
- **Viola azione** (#6035ff, `accent`): il viola del logo. Pulsante principale pieno (Email, anche nella 404), "Contatti" nell'header (contorno e testo, pieno in hover e quando è la sezione corrente), link testuali (`.link`), sottolineatura della voce di menu corrente, hover del pulsante Copia. Testo bianco sopra: 6,1:1.
- **Viola in hover** (#4a22e0, `accent-hover`): solo l'hover del pulsante principale.
- **Colori del logo** (#6035ff–#6a4cff, #30189f–#3820b8, ciano #18b6ff–#00c8f8): solo dentro `logo.svg` e le icone derivate. Il ciano su bianco è 2,3:1 e non si usa mai per testo, bordi o focus.

### Secondary
- **Approvato** (#0a7d4f, `ok`): testo della riga approvata, segno di spunta, etichetta della nota approvata dell'hero. Con **Velo approvato** (#e6f3ec, `ok-wash`) come fondo dei gettoni approvati e della nota approvata, e **Filo approvato** (#a9d3bd, `ok-line`) come bordo della nota approvata. Una citazione non è un giudizio: non usa mai il verde.

### Tertiary
- **Scartato** (#c62828, `no`): testo e barratura della riga scartata, segno a croce, etichetta delle note scartate. Con **Velo scartato** (#fbeceb, `no-wash`) come fondo dei gettoni e delle note scartate, e **Filo scartato** (#eeb9b6, `no-line`) come loro bordo.

### Neutral
- **Carta** (#ffffff, `paper`): sfondo della pagina, dell'header, dei pulsanti secondari, della figura dell'estratto e dei tag dello stack. È anche il `theme-color`.
- **Indaco sezione** (#f7f6fb, `tint`): sezioni alternate (Metodo, Progetti) e note di citazione.
- **Inchiostro secondario** (#575170, `ink-2`): paragrafi, didascalie, link di navigazione a riposo, cartellini del registro, footer, bordo del pulsante Copia, colore della scrollbar. Saturazione bassa: sul testo lungo un blu-viola più saturo affatica e somiglia a un link.
- **Filo** (#e1dfec, `rule`): filetti tra righe, bordo dell'header dopo lo scroll, bordi della figura e dei tag dello stack.
- **Gettone** (#efeef7, `chip`): fondo dei gettoni proposti, del cartellino "Agente AI" e delle righe citate dell'estratto.
- **Selezione** (#ded8fd, `selection`): solo `::selection`.

### Named Rules
**La Regola del Giudizio.** Verde vuol dire approvato, rosso vuol dire scartato, e nient'altro. Ogni uso di `ok` o `no` deve commentare una decisione di revisione (riga di token, nota, segno, riga citata); un uso decorativo è un errore.

**La Regola dell'Azione.** Il viola (`accent`) indica dove si agisce: pulsante principale, "Contatti", link, voce corrente. Mai su titoli, fondi di sezione, filetti o decorazioni.

**La Regola del Logo.** Il gradiente e il ciano esistono solo dentro il logo. Il logo compare nell'header (24px di altezza, accanto al nome, `alt` vuoto perché il nome è scritto), nel footer (18px), nella 404 (36px), nelle icone e nell'immagine social; mai ingrandito come decorazione di sezione.

**La Regola della Carta.** Niente gradienti, aloni o sezioni scure nella pagina. L'unica variazione di fondo tra sezioni è `tint`.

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
- **Body** (400, 1.0625rem, 1.6, misura 36rem nelle righe e nel testo dell'hero): testo corrente; anche brand dell'header (800).
- **Label** (600, 0.9375rem): link di navigazione, cartellini del registro, liste fatti.
- **Small** (600, 0.875rem): intestazione della fascia clienti; footer a 400.
- **Caption** (400, 0.8125rem): legenda dell'estratto.
- **Mono** (400, 0.8125rem, 1.55): tag dello stack; il corpo delle note di revisione sale a 0.875rem (0.8125rem sotto i 600px) perché porta il giudizio.
- **Mono code** (400, 0.8125rem, 1.75): estratto del `CLAUDE.md`.
- **Mono label** (700, 0.75rem): cartellini di responsabilità, didascalia dell'estratto, etichetta delle note (qui in maiuscolo con tracking 0.06em, dentro la nota e mai sopra un titolo).

### Named Rules
**La Regola del Monospazio.** JetBrains Mono compare solo per le regole citate (note), i cartellini di responsabilità (Antonio / Agente AI), i tag dello stack e l'estratto del `CLAUDE.md`. Titoli, gettoni, testo corrente e pulsanti restano in Schibsted Grotesk.

**La Regola senza Occhiello.** Nessuna etichetta, occhiello o kicker sopra i titoli. Ogni sezione si apre direttamente con l'`h2`, al massimo seguito da un paragrafo Lead. Un solo `h1`: la riga approvata del titolo.

## Layout

- Contenitore `min(1200px, 100% - 3rem)`; header fisso alto 64px (`--header-h`) con `scroll-padding-top` di 64px, così dopo un salto non resta visibile la sezione precedente.
- Sezioni con padding 6.5rem sopra e 5.5rem sotto (4.5rem / 4rem sotto i 600px); testata di sezione larga al massimo 46rem con 3rem di distacco.
- Ordine delle sezioni: hero, Principi, Metodo, Servizi, Progetti, Competenze, Contatti (Principi e Metodo sono un unico discorso e restano adiacenti).
- Hero: griglia `1fr / 19rem` con gap 2rem 4rem (token a sinistra, note a destra); sotto, filetto `rule` e piede a due colonne (nome e testo di 36rem a sinistra; azioni, larghe al massimo 30rem e con i tre pulsanti di pari larghezza, a destra); fascia clienti 3rem più in basso.
- Principi: righe `1fr / 19rem` separate da filetti, 2rem di padding verticale; la nota di prova sta nella colonna stretta, allineata alla colonna delle note dell'hero.
- Metodo: `1fr / 27rem`; passi in griglia 2×2 (gap 2.25rem 2.5rem) a sinistra, figura dell'estratto a destra.
- Registro (Progetti, Servizi): righe `13rem / 1fr` con gap 0.75rem 2.5rem e padding 1.75rem, filetto sopra ogni riga e sotto l'ultima. Nei Progetti le righe compatte dei progetti precedenti hanno padding 0.9rem, sotto un sottotitolo a 3rem di distanza.
- Competenze: due colonne (gap 2.5rem 4rem).
- Contatti: filetto di 2px in inchiostro, testo a sinistra e azioni a destra allineate in basso.
- **960px:** tutte le griglie a due colonne passano a una (hero, righe, metodo, piede dell'hero, contatti, aree); il piede dell'hero diventa nome, testo, azioni (prima la presentazione, poi il contatto; "Contatti" resta sempre visibile nell'header); l'etichetta della fascia clienti va sopra i loghi, in griglia da tre; il footer va una voce per riga; accanto al brand compare la sezione corrente; le note dell'hero affiancate in due colonne sotto l'`h1`; compare il menu a scomparsa.
- **600px:** note, passi e registro a una colonna (il cartellino del registro diventa una riga in linea); note più compatte (0.8125rem); la fascia clienti sale subito dopo le note, prima di nome, testo e azioni (la prova più rapida per chi arriva dal telefono); azioni in griglia a due colonne con Email a tutta larghezza sopra WhatsApp e LinkedIn affiancati; loghi dei clienti in griglia da due; anche le parti del ruolo nel footer vanno una per riga.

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
Rettangoli decisi: il viola del logo per l'azione principale, inchiostro su carta per le altre.
- **Primary** (`.btn.btn-primary`): fondo `accent`, testo `paper`, peso 700, bordo 2px `accent`, raggio 4px, altezza minima 48px, padding 0.7rem 1.25rem. Hover `accent-hover` (fondo e bordo). È sempre e solo Email.
- **Secondary** (`.btn`): fondo `paper`, testo e bordo 2px `ink`; hover invertito (fondo `ink`, testo `paper`). WhatsApp e LinkedIn, alla pari, con una freccia SVG di 12px per il link esterno e testo `sr-only` "(si apre in una nuova scheda)".
- Active: abbassamento di 1px. Focus: anello globale di 3px `ink` con offset 3px. Nessuno stato disabled.
- **Link testuale** (`.link`): peso 700, testo `accent`, sottolineatura 2px (la sottolineatura resta: viola e inchiostro si distinguono soprattutto per luminosità); per esempio il link a LinkedIn nella testata dei Progetti.
- **Copia** (`.copy`): pulsante piccolo su `paper`, bordo 1px `ink-2` (hover `accent`), raggio 3px, altezza minima 44px; accanto all'indirizzo email sotto le azioni di contatto, diventa "Copiato" per 4 secondi e lo annuncia con una regione `aria-live`; la larghezza minima di 9.5em evita che il pulsante cambi misura. Senza API degli appunti, o se la copia è rifiutata, seleziona l'indirizzo e mostra "Indirizzo selezionato, pronto da copiare." in Caption `ink-2`.

### Signature Component: Gettoni di revisione
Il titolo dell'hero come revisione (`.tokens`): tre righe divise in token, ciascuno un gettone (`.t`) con fondo `chip`, padding 0 0.14em, raggio 0.1em. La riga proposta resta in `ink`; la riga scartata (`del`, `aria-hidden`) ha gettoni in `no-wash`, testo `no` e barratura `no` che si traccia da sinistra; la riga approvata ha gettoni in `ok-wash` e testo `ok`. La riga proposta e quella approvata formano l'`h1`. I gettoni scartati sono vuoti nell'HTML e il testo arriva dal CSS (`data-t` e `::before`): la frase scartata non entra nel testo del titolo letto da motori di ricerca, modalità lettura, copia-incolla e riassunti AI.

### Signature Component: Note di revisione
Commenti a margine (`.note`): fondo tinto, bordo pieno 1px, raggio 4px, padding 0.875rem 1rem, testo Mono in `ink`. Aprono con il segno (`app-review-mark`, cerchio di 22px pieno con spunta o croce SVG in `paper`) e un'etichetta Mono label maiuscola nel colore del giudizio. **Approvata** (`.note-ok`): `ok-wash` / `ok-line`; **Scartata** (`.note-no`): `no-wash` / `no-line`, con la proposta scartata ripetuta in `sr-only` perché la riga barrata è nascosta ai lettori di schermo. **Citazione** (`.note-quote`): fondo `tint`, bordo `rule`, etichetta in `ink-2`, nessun segno; contiene la regola citata nei principi, con i tratti tra backtick resi come `code` su `paper` e bordo `rule`.

### Principi
Righe con filetto (`.row`): titolo e testo a sinistra (misura 36rem), nota di citazione a destra con la fonte come etichetta. La regola viene da una specifica reale di un cliente, anonimizzata, con la fonte come etichetta (`clientRule`); in mancanza è la riga del `CLAUDE.md` del sito ("Dal CLAUDE.md di questo sito", verificata da un test).

### Metodo
- **Passo** (`.step`): filetto superiore di 2px `ink`, titolo preceduto dal numero del passo in `ink-2` (contatore CSS: l'ordine conta), cartellino di responsabilità, testo in `ink-2`.
- **Cartellino** (`.owner`): Mono label, bordo 1px `ink`, raggio 3px. "Antonio" su `paper`; "Agente AI" su `chip` con bordo `chip`, così la differenza si legge senza colore di giudizio.
- **Esiti della validazione** (`.verdicts`): sotto il passo Validazione, due etichette Mono label maiuscole con il segno di revisione da 18px, "Approvato" (`ok` su `ok-wash`, bordo `ok-line`) e "Scartato" (`no` su `no-wash`, bordo `no-line`), raggio 3px. È l'unico punto fuori dall'hero dove compaiono verde e rosso, perché lì c'è una decisione di revisione.
- **Estratto** (`.spec`): figura su `paper`, bordo 1px `rule`, raggio 4px; didascalia Mono label in `ink-2` sopra un filetto; una riga introduttiva in linguaggio semplice (0.875rem, `ink-2`, al massimo 60ch). Di base mostra solo le tre regole del sito legate ai principi (`.spec-rules`), nello stesso ordine dei principi: blocchi su `chip` (raggio 2px) con la riga in Mono code e sotto "Principio: …" in sans 700 0.75rem `ink-2`, il titolo del principio che dimostrano. L'estratto completo sta in un `details` "Estratto completo" (sommario in 700 0.875rem `accent`, alto almeno 44px, con una freccia che ruota all'apertura): `pre` Mono code non focalizzabile (va a capo, non scorre), le stesse righe evidenziate su `chip` (senza ripetere il principio, già scritto sopra) e una legenda Caption con campione `chip` / `rule`.

### Registro (Progetti, Servizi)
Righe (`.ledger-row`) con cartellino a sinistra in Label `ink-2` (anni in 700 `ink` con cifre tabulari; o destinatario del servizio) e contenuto a destra (misura 36rem): titolo (link esterno se il progetto ha una pagina pubblica), testo, poi per i progetti la lista fatti (Stack come tag, Temi come testo). I servizi chiudono con un solo pulsante principale verso `#contatti`, dopo l'elenco.

Progetti: i primi `featuredProjects` (4) in righe complete; i precedenti sotto il sottotitolo "Progetti precedenti" (`h3`, 1rem, `ink-2`) in righe compatte (`.ledger-compact`): anni a sinistra, nome in 700 `ink` e ambito in `ink-2` sulla stessa riga.

### Chips: tag dello stack
`.tools li`: Mono 0.8125rem, fondo `paper`, bordo 1px `rule`, raggio 3px, padding 0.15rem 0.5rem, gap 0.4rem. Usati nei progetti e nelle aree di competenza.

### Competenze
Aree (`.area`) con filetto superiore di 2px `ink`, titolo, testo (60ch) e tag dello stack.

### Logo
`public/logo.svg` (436×280): una "A" costruita da un nastro viola in gradiente (#6035ff–#6a4cff), una piega indaco (#30189f–#3820b8) e una barra ciano (#18b6ff–#00c8f8). Si usa così com'è, mai ricolorato, su fondo bianco:
- **Header:** prima del nome, alto 24px, gap 0.6rem, `alt=""` (il nome scritto accanto fa da testo del link).
- **Footer:** marchio di 18px prima delle voci.
- **404:** sopra il titolo, 36px. Sotto il testo due pulsanti: "Pagina iniziale" pieno `accent` e "Contatti" (`/#contatti`) a contorno `ink`, per chi arriva da un link vecchio e vuole scrivere.
- **Icone:** `favicon.svg` (stesso disegno su un riquadro bianco arrotondato, che lo tiene leggibile anche sulle barre delle schede scure), `favicon.ico` (16/32/48 px, di riserva) e `apple-touch-icon.png` (180px su bianco), tutte generate dal logo.
- **Immagine social:** `og-image.png` 1200×630 su bianco: logo e nome in alto, le tre righe della revisione dei token (proposta, scartata barrata, approvata), filetto di 2px `ink` e in basso il ruolo in `ink-2` e "Kotlin · Android · AI" in `ink` 700 (il viola resta alle azioni). La riga scartata è a 46px contro i 60px delle altre, perché resti leggibile anche nell'anteprima ridotta di LinkedIn.

### Navigation
Header fisso, bianco pieno, alto 64px; filetto `rule` dopo lo scroll (transizione 0.2s). Brand a sinistra (logo e nome, 800, 1.0625rem); link in Label `ink-2`, hover `ink`; la sezione visibile riceve `aria-current="location"` e si mostra in `ink` con sottolineatura di 2px `accent`. "Contatti" è un pulsante a contorno di 2px `accent` con testo `accent` (raggio 4px, alto almeno 44px), pieno `accent` con testo bianco in hover e quando è la sezione corrente (in fondo alla pagina è sempre la corrente). Ogni voce porta alla sezione con lo stesso nome (Principi, Metodo, Servizi, Progetti, Competenze), più Contatti; i titoli delle sezioni contengono la parola della voce. Sotto i 960px, a menu chiuso, la sezione corrente compare accanto al brand (`.nav-current`, Label `ink-2` dopo una barra `rule`, `aria-hidden` perché `aria-current` resta sul link); sotto i 600px, quando c'è una sezione corrente, il nome del brand resta solo per i lettori di schermo e lo spazio va alla sezione. I link diventano un pannello a tendina su `paper` con righe separate da filetti e chiuso in basso da un filetto di 2px `ink`, che lo stacca dalla pagina, aperto da un pulsante di 44px con `aria-expanded`: all'apertura il focus va sul primo link; Esc chiude e riporta il focus sul pulsante; il clic su un link, un clic fuori dalla barra o lo scroll chiudono.

### Contatti
Blocco con filetto superiore di 2px `ink`: `h2` Headline, testo, e le stesse azioni dell'hero (`app-contact-actions`, sempre Email, WhatsApp, LinkedIn in quest'ordine, poi l'indirizzo email in chiaro in grassetto `ink`, testo selezionabile con un tocco e non un secondo link mailto, con il pulsante Copia). Sotto i 600px Email occupa tutta la riga, WhatsApp e LinkedIn dividono la seconda a metà.

### Fascia clienti
"Hanno lavorato con me" in Small `ink-2` (accanto ai loghi su desktop, sopra sotto i 960px), poi loghi alti 32px (max 132px) in scala di grigi all'80% di opacità, a colori pieni in hover; i clienti senza logo come testo 700 `ink-2`.

### Footer
Fuori da `<main>`: filetto `rule`, marchio del logo (18px) e poi, in Small 400 `ink-2`, una riga con anno e nome, ruolo, luogo ed eventuale P.IVA; il ruolo è una voce sola che va a capo solo tra le sue parti, le altre restano intere. Sotto i 960px le voci vanno una per riga senza separatori, così nessun "·" resta isolato; sotto i 600px anche le parti del ruolo vanno una per riga.

### Motion
La revisione si svolge una sola volta al caricamento, con `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease`): ogni gettone entra (0.5s, opacità, 0.3em di salita, sfocatura da 6px) in cascata di 35ms a partire da 60ms; la barratura si traccia (0.4s, `scaleX` da sinistra) a +380ms; i gettoni approvati entrano a +300ms; le note appaiono a 0.55s (scartata) e 0.85s (approvata). Scroll morbido sulle ancore. Con `prefers-reduced-motion: reduce` animazioni e transizioni sono disattivate e si vede subito lo stato finale.

## Do's and Don'ts

### Do:
- **Do** usare `ok` (#0a7d4f) e `no` (#c62828), con i loro `-wash` e `-line`, solo per commentare una decisione approvata o scartata: le note dell'hero e gli esiti del passo Validazione.
- **Do** aprire ogni sezione con l'`h2` (Headline, 800, -0.03em) senza nulla sopra.
- **Do** citare il `CLAUDE.md` del sito alla lettera nell'estratto del metodo, ed evidenziare in `chip` le righe legate ai principi; un test verifica l'allineamento. Le regole da specifiche di clienti nelle note dei principi dichiarano la fonte.
- **Do** usare il viola `accent` (#6035ff) solo per le azioni: pulsante principale, "Contatti", link testuali, voce di menu corrente.
- **Do** tenere Email come pulsante pieno `accent` delle azioni di contatto e WhatsApp e LinkedIn come pulsanti secondari alla pari, con l'indirizzo email sempre visibile; ogni invito al contatto porta a `#contatti`.
- **Do** costruire la struttura con filetti (1px `rule`, 2px `ink`) e l'alternanza `paper` / `tint` (Principi carta, Metodo tinta, Servizi carta, Progetti tinta, Competenze carta).
- **Do** usare le variabili di `:root` (`--paper`, `--tint`, `--ink`, `--ink-2`, `--rule`, `--chip`, `--accent`, `--accent-hover`, `--ok*`, `--no*`, `--sans`, `--mono`, `--ease`, `--header-h`) invece di valori scritti a mano.
- **Do** mantenere pulsanti alti almeno 48px, il toggle del menu a 44px, il focus a 3px `ink` e lo stato finale statico con `prefers-reduced-motion`.
- **Do** scrivere in registro impersonale verso il visitatore e in prima persona per Antonio.

### Don't:
- **Don't** usare gradienti, aloni, `box-shadow`, `backdrop-filter` o sezioni scure: il gradiente esiste solo dentro il logo.
- **Don't** usare il ciano del logo fuori dal logo (2,3:1 su bianco), né il viola su titoli, fondi di sezione o decorazioni.
- **Don't** ricolorare, deformare o ingrandire il logo come decorazione di sezione.
- **Don't** usare il verde o il rosso come decorazione, accento di marca o stato generico.
- **Don't** mettere occhielli, kicker o etichette sopra i titoli.
- **Don't** dare alle note una barra colorata su un solo lato: il bordo è sempre pieno.
- **Don't** usare JetBrains Mono per titoli, gettoni, testo corrente o pulsanti.
- **Don't** riprodurre il costume da IDE (finestra scura, tre pallini) né il kit landing AI (statistiche, card fluttuanti, pillole).
- **Don't** superare 4px di raggio su controlli e superfici.
