---
name: Antonio Iovine
description: Sito one-page di un Software Engineer Backend & Mobile; una persona e un metodo raccontati in linguaggio semplice, per chi cerca un freelance.
colors:
  paper: "#ffffff"
  tint: "#f3f1ed"
  ink: "#141414"
  ink-2: "#4f4f4f"
  rule: "#e2e0dc"
  chip: "#eceae6"
  selection: "#e6e3dd"
  accent: "#141414"
  accent-hover: "#3a3a3a"
  ok: "#0a7d4f"
  ok-wash: "#e6f3ec"
  ok-line: "#a9d3bd"
  no: "#c62828"
  no-wash: "#fbeceb"
  no-line: "#eeb9b6"
  on-ink: "#ffffff"
  on-ink-2: "#c8c8c8"
  rule-ink: "#3a3a3a"
  on-accent-2: "#d4d4d4"
  on-accent: "#ffffff"
  accent-text: "#141414"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  display-compact:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  closing:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  card-title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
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
    fontWeight: 700
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  hairline: "2px"
  sm: "3px"
  md: "4px"
  tab: "10px"
  lg: "12px"
  app-icon: "22%"
  pill: "999px"
  round: "50%"
spacing:
  actions-gap: "0.625rem"
  gutter: "1.5rem"
  row: "2rem"
  head-gap: "3rem"
  column-gap: "4rem"
  section-mobile: "4.5rem"
  section-bottom: "6rem"
  section: "7rem"
  header: "64px"
  aside: "21rem"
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
  hero-photo:
    backgroundColor: "{colors.chip}"
    rounded: "{rounded.round}"
    size: "64px"
  owner-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "0.1rem 0.55rem"
  owner-chip-ai:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
  tool-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "0.15rem 0.5rem"
  verdict-ok:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.6rem 0.25rem 0.3rem"
  verdict-no:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.6rem 0.25rem 0.3rem"
  section-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    padding: "7rem 0 6rem"
  section-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    padding: "7rem 0 6rem"
---

# Design System: Antonio Iovine

## Overview

**Creative North Star: "Una persona, un metodo"**

Il sito presenta una persona a chi cerca un freelance, anche senza essere tecnico. Il messaggio centrale resta lo stesso (l'AI genera codice, l'esperienza decide cosa arriva agli utenti), ma si dice a parole e non si mette in scena: niente gettoni, barrature o estratti di file. Il titolo è una frase in due righe, la prima in secondo piano; sotto, chi sono (con una foto piccola, che accompagna il nome senza prendersi la scena), cosa faccio e come contattarmi. Il Metodo mostra chi fa cosa con la revisione di una modifica (l'AI propone, Antonio approva o scarta), i Progetti e il Percorso danno la prova.

Dal 2026-12-19 la palette è **Carta e nero**, scelta da Antonio dopo averla provata sul sito: carta bianca, inchiostro quasi nero, nessun colore proprio. Il colore sulla pagina viene dai progetti, dalle illustrazioni dei Servizi e dagli esiti della revisione (verde e rosso). Anche il logo è in bianco e nero, con la diagonale grigia.

**Ogni sezione ha una composizione sua** (round del 2026-12-19, dopo il giudizio "sezioni monotone, muri di testo, tutte con lo stesso stile"). Prima Servizi, Progetti e Percorso erano lo stesso registro a due colonne, e tutte le sezioni si aprivano con lo stesso titolo e alternavano solo bianco e grigio: niente spiccava. Ora il ritmo è carta (hero), fascia scura (Metodo), bento con illustrazioni animate (Servizi), una scheda con il progetto scelto in grande e le tecnologie in orbita attorno alla sua icona (Progetti), linea del tempo (Percorso), aree e grafico (Competenze), fascia scura di chiusura (Contatti). Riferimento di linea: i siti fatti da Amony per i clienti (La Rusticana su tutti), dove fasce a pieno colore e composizioni diverse danno il passo alla pagina.

Anti-riferimenti confermati: il kit landing "AI-SaaS" (gradiente viola-azzurro steso sulla pagina, alone, statistiche gonfiate, card fluttuanti), il costume da IDE (finestre di editor scure, terminali finti) e, dal primo redesign, il sito "troppo tecnico" che mostrava file di regole a chi cerca un professionista. Riferimento di linea (non di aspetto): siti personali che mettono al centro la persona, il percorso e un metodo spiegato a parole. Il tono è quello di un professionista che si presenta: chiaro, sobrio, verificabile.

**Key Characteristics:**
- Carta bianca (`paper`) e inchiostro quasi nero (`ink`); sezioni in grigio caldo (`tint`) e due fasce piene in nero (Metodo e Contatti), il colore del marchio e non un tema scuro.
- Le azioni usano lo stesso nero (`accent`): le distingue la forma (pulsante pieno, contorno, sottolineatura), non il colore. Il logo, in tre tinte piatte, nell'header, nel footer, nella 404, nelle icone e nell'immagine social.
- Verde (`ok`) e rosso (`no`) con funzione unica: la revisione del Metodo (righe aggiunte e tolte, esiti Approvato e Scartato, "Pronta per il rilascio").
- Titolo in due righe a scala display, che entra al caricamento seguito da persona, testo, contatti e clienti.
- Foto piccola (64px, tonda) accanto al nome, mai in primo piano.
- Filetti di 1px (`rule`) e di 2px in inchiostro come struttura; angoli quasi vivi (2–4px).
- Nessuna sezione ripete la composizione di un'altra.
- Monospazio solo per i tag dello stack.

## Colors

Carta bianca e nero. Il colore viene dai progetti, dalle illustrazioni dei Servizi e dagli esiti della revisione.

### Primary
- **Inchiostro** (#141414, `ink`): testo principale, titoli (la seconda riga dell'`h1`), contorni dei pulsanti secondari e loro hover pieno, filetti di 2px sopra aree e contatti, anello di focus.
- **Due ruoli per il colore d'azione.** `accent` è il colore dei fondi pieni (pulsante principale, "Contatti" in hover e quando è la sezione corrente, fascia dell'invito) e sopra ci va `on-accent`; `accent-text` è lo stesso colore quando fa da testo, contorno o sottolineatura sulla carta (link, "Contatti", voce corrente). In Carta e nero coincidono; servono separati perché nella barra delle palette (vedi Logo) un colore d'azione chiaro (un giallo) non si legge come testo sulla carta.
- **Nero azione** (#141414, `accent`): lo stesso nero dell'inchiostro. Pulsante principale pieno (Email, anche nella 404), "Contatti" nell'header (contorno e testo, pieno in hover e quando è la sezione corrente), link testuali (`.link`, sempre sottolineati), sottolineatura della voce di menu corrente. Testo bianco.
- **Nero in hover** (#3a3a3a, `accent-hover`): solo l'hover del pulsante principale.
- **Nastro** nero con piega #000000 e diagonale grigia #7a7a7a.

### Secondary
- **Approvato** (#0a7d4f, `ok`): testo e segno di spunta dell'esito "Approvato" e righe aggiunte nella revisione del Metodo, su **Velo approvato** (#e6f3ec, `ok-wash`) con bordo **Filo approvato** (#a9d3bd, `ok-line`).

### Tertiary
- **Scartato** (#c62828, `no`): testo e segno a croce dell'esito "Scartato", righe tolte e barratura della riga scartata nella revisione del Metodo, su **Velo scartato** (#fbeceb, `no-wash`) con bordo **Filo scartato** (#eeb9b6, `no-line`).

### Neutral
- **Carta** (#ffffff, `paper`): sfondo della pagina, dell'header, dei pulsanti secondari, dei cartellini "Decido io" e dei tag dello stack. È anche il `theme-color`.
- **Grigio caldo** (#f3f1ed, `tint`): fondo di Servizi, Progetti e, quando c'è il Percorso, Competenze.
- **Inchiostro secondario** (#4f4f4f, `ink-2`): prima riga dell'`h1`, paragrafi, didascalie, cerchio tratteggiato dell'agente AI e numeri di riga della revisione, link di navigazione a riposo, cartellini del registro, footer, colore della scrollbar. Grigio neutro (8:1 sulla carta, 7:1 su `tint`): stacca la prima riga dell'`h1` e i paragrafi dal nero dei titoli.
- **Filo** (#e2e0dc, `rule`): filetti tra righe, bordi della scheda della revisione, bordo dell'header dopo lo scroll, bordi dei tag dello stack.
- **Gettone** (#eceae6, `chip`): fondo del cartellino "Propone l'AI" e segnaposto della foto mentre carica.
- **Selezione** (#e6e3dd, `selection`): `::selection` e hover del pulsante principale sulle fasce scure.

### Fasce scure
- **Su inchiostro** (#ffffff, `on-ink`): titoli, testo forte, pulsanti e filetti di 2px sulle fasce `ink`.
- **Su inchiostro, secondario** (#c8c8c8, `on-ink-2`): paragrafi sulle fasce (contrasto 11:1 su `ink`).
- **Filo su inchiostro** (#3a3a3a, `rule-ink`): filetti sottili sulle fasce.
- **Su azione, secondario** (#d4d4d4, `on-accent-2`): il testo sotto la frase della fascia dell'invito nei Servizi (contrasto 12:1 su `accent`).

### Named Rules
**La Regola del Giudizio.** Verde vuol dire approvato, rosso vuol dire scartato, e nient'altro. Ogni uso di `ok` o `no` deve commentare una decisione di revisione (oggi solo la revisione del Metodo); un uso decorativo è un errore.

**La Regola dell'Azione.** Il colore d'azione (`accent`, in Carta e nero lo stesso nero dell'inchiostro) indica dove si agisce, e con il nero lo si riconosce dalla forma (pieno, contorno, sottolineatura di 2px): pulsante principale, "Contatti", link, voce corrente, e la fascia dell'invito in fondo ai Servizi, che è tutta un'azione. Unica eccezione, dal 2026-12-19: le illustrazioni del bento dei Servizi, dove l'azione e le sue tinte disegnano ciò che il servizio fa (l'app, il clic, il team), come nel riferimento scelto da Matteo. Mai su titoli, altri fondi di sezione, filetti o altre decorazioni.

**La Regola del Logo.** Il nastro usa tre tinte piatte. Il logo compare nell'header (24px di altezza, accanto al nome, `alt` vuoto perché il nome è scritto), nel footer (18px), nella 404 (36px), nelle icone e nell'immagine social; mai ingrandito come decorazione di sezione.

**La Regola della Carta.** Niente gradienti, aloni o temi scuri. Le variazioni di fondo tra sezioni sono `tint` e, solo per Metodo e Contatti, la fascia piena `ink`: il nero del marchio, non uno sfondo scuro qualsiasi. Sulle fasce valgono `on-ink`, `on-ink-2` e `rule-ink`; `accent` non ci va, perché su `ink` non si distingue: lì il pulsante principale è bianco.

## Typography

**Display e testo:** Schibsted Grotesk (variabile 400–900, self-hosted, OFL), fallback system-ui, -apple-system, Segoe UI, Roboto. Un grotesk editoriale stretto, che a peso 800 con tracking negativo regge il titolo a scala display senza sembrare un prodotto SaaS.

**Mono:** JetBrains Mono (variabile 100–800, self-hosted, OFL), fallback ui-monospace, Cascadia Code, Consolas. Riservato ai tag dello stack.

Entrambi i font sono in `public/fonts` in due sottoinsiemi (latin, latin-ext) con `font-display: swap`; i due file latin sono precaricati in `index.html`.

### Hierarchy
- **Display** (800, clamp(2.5rem, 6vw, 5.5rem), 1.02, -0.038em, larghezza massima 20ch): solo l'`h1` dell'hero. La prima riga ("L'AI genera codice.") è a peso 700 in `ink-2`, la seconda in `ink`: la premessa resta in secondo piano, la tesi in primo.
- **Display compatto** (800, clamp(2rem, 6vw, 3rem), 1.1, -0.03em): solo l'`h1` della pagina 404.
- **Headline** (800, clamp(2.25rem, 4.4vw, 3.75rem), 1.02, -0.035em): `h2` di sezione.
- **Closing** (800, clamp(2.75rem, 7vw, 5.5rem), 0.98, -0.04em, al massimo 14ch): solo l'`h2` dei Contatti, la chiusura.
- **Card title** (800, clamp(1.375rem, 2.2vw, 1.75rem), -0.025em): il progetto scelto a clamp(2.25rem, 3.4vw, 2.75rem), le aziende del percorso a clamp(1.5rem, 2.6vw, 2rem) e le aree a 1.375rem.
- **Name** (800, 1.5rem, 1.2, -0.02em; 1.25rem sotto i 600px): il nome accanto alla foto nell'hero; il ruolo sotto è **Subtitle** (600, 1rem) in `ink-2`.
- **Title** (700, 1.25rem, 1.15, -0.02em): `h3` di progetti, percorso e aree; nelle schede dei servizi 800 con 1.2 di interlinea.
- **Lead** (400, 1.125rem, 1.6): sottotitolo delle testate di sezione.
- **Body** (400, 1.0625rem, 1.6, misura 36rem nelle righe e nel testo dell'hero): testo corrente; anche brand dell'header (800).
- **Label** (600, 0.9375rem): link di navigazione, cartellini del registro, liste fatti.
- **Small** (0.875rem): a 600 nelle voci delle illustrazioni dei Servizi; a 400 negli anni dello stack nel tempo e nel footer.
- **Caption** (700, 0.8125rem): esiti della revisione nel Metodo (Approvato, Scartato).
- **Mono** (400, 0.8125rem, 1.55): tag dello stack; righe di codice della revisione del Metodo (1.65 di interlinea).

### Named Rules
**La Regola del Monospazio.** JetBrains Mono compare solo nei tag dello stack. Titoli, cartellini, esiti, testo corrente e pulsanti restano in Schibsted Grotesk: chi non è tecnico non deve leggere "codice".

**La Regola senza Occhiello.** Nessuna etichetta, occhiello o kicker sopra i titoli. Ogni sezione si apre direttamente con l'`h2`, al massimo seguito da un paragrafo Lead. Un solo `h1`: le due righe del titolo dell'hero.

## Layout

- Contenitore `min(1200px, 100% - 3rem)`; header fisso alto 64px (`--header-h`) con `scroll-padding-top` di 64px, così dopo un salto non resta visibile la sezione precedente.
- Sezioni con padding 7rem sopra e 6rem sotto (4.5rem / 4rem sotto i 600px); testata di sezione larga al massimo 48rem con 3.5rem di distacco. Progetti e Percorso hanno la testata divisa: titolo a sinistra, testo (27rem) a destra allineato in basso.
- Ordine delle sezioni: hero, Metodo, Servizi, Progetti, Percorso (solo se ci sono dati), Competenze, Contatti.
- Hero: titolo a tutta larghezza (al massimo 20ch); 3.5rem sotto, filetto `rule` e piede a due colonne (foto e nome, poi testo di 36rem a sinistra; azioni, larghe al massimo 30rem e con i tre pulsanti di pari larghezza, a destra); fascia clienti 3rem più in basso.
- Metodo (fascia `ink`): titolo e frase a sinistra, scheda della revisione a destra (41rem, gap 5rem); una colonna sotto i 960px.
- Servizi (fondo `tint`): titolo centrato, poi il bento su sei colonne (gap 1rem): tre schede da due colonne in alto, due da tre sotto. Sotto i 960px due colonne con l'ultima scheda larga quanto la riga, sotto i 600px una colonna e titolo a sinistra. A 6rem dal bento la fascia dell'invito a tutta larghezza chiude la sezione (che perde il padding inferiore), con la frase e il testo a sinistra e il pulsante a destra. Sotto i 960px una colonna, e nella fascia il pulsante va sotto il testo; sotto i 600px il pulsante è largo quanto la pagina.
- Progetti: una scheda con l'illustrazione (2fr) a sinistra e i dettagli (3fr) a destra, sotto le quattro schede dei progetti a tutta larghezza (due per riga sotto i 1080px). Sotto i 960px illustrazione (alta 18rem), schede e dettagli in colonna; sotto i 600px le schede mostrano solo l'icona, quattro in una riga.
- Percorso: linea del tempo larga al massimo 54rem, contenuto rientrato di 3rem (2.25rem sotto i 600px), 3rem tra un'azienda e l'altra.
- Competenze: due colonne (gap 2.5rem 4rem).
- Contatti (fascia `ink`, padding 7.5rem / 8rem): titolo grande su tutta la riga, sotto testo a sinistra e azioni a destra allineate in basso; una colonna sotto i 960px.
- **960px:** le griglie a due colonne passano a una (piede dell'hero, contatti, aree); il Metodo va su una colonna, titolo sopra la scheda; il piede dell'hero diventa nome, testo, azioni (prima la presentazione, poi il contatto; "Contatti" resta sempre visibile nell'header); il footer va una voce per riga; accanto al brand compare la sezione corrente; compare il menu a scomparsa.
- **600px:** schede dei progetti ridotte all'icona; nella scheda del Metodo numeri di riga più stretti e codice a 0.75rem; nel percorso gli anni salgono sopra il nome dell'azienda; foto a 56px; la fascia clienti sale subito dopo il titolo, prima di nome, testo e azioni (la prova più rapida per chi arriva dal telefono); azioni in griglia a due colonne con Email a tutta larghezza sopra WhatsApp e LinkedIn affiancati; anche le parti del ruolo nel footer vanno una per riga.

## Elevation & Depth

Il sistema è **piatto**: nessuna `box-shadow`, nessun `backdrop-filter`, nessun alone. La profondità si costruisce solo con filetti (1px `rule`, 2px `ink`), con l'alternanza `paper` / `tint` / fascia `ink` e con i fondi tinti degli esiti della verifica. L'header resta bianco pieno e guadagna solo un filetto inferiore dopo 8px di scroll.

### Named Rules
**La Regola del Foglio.** Niente ombre, gradienti o glow; le sole sezioni scure sono le due fasce `ink`. Se un elemento deve emergere, lo fanno peso, filetto o un fondo tinto con significato.

## Shapes

Angoli quasi vivi e coerenti: 12px sulle schede del bento dei Servizi e sulla scheda dei Progetti, più morbide come nel riferimento; 10px sulle schede per scegliere il progetto; 6px sulla scheda della revisione del Metodo; 4px su pulsanti, pulsante Contatti dell'header, file e commenti della revisione; 3px sui piccoli cartellini (esiti, tag dello stack); 2px sull'anello di focus. Le icone delle app dei progetti hanno il raggio delle icone degli store (22%). Le pillole dei Servizi sono a 999px. Il cerchio (50%) è riservato alla foto, ai gettoni delle tecnologie in orbita nei Progetti, agli avatar della revisione, ai segni di revisione, ai punti elenco dei risultati e ai nodi della linea del tempo del Percorso.

### Named Rules
**La Regola del Bordo Pieno.** Gli elementi tinti hanno il bordo su tutti e quattro i lati; mai una barra laterale colorata su un solo lato.

## Components

### Buttons
Rettangoli decisi: nero pieno per l'azione principale, contorno nero su carta per le altre.
- **Primary** (`.btn.btn-primary`): fondo `accent`, testo `paper`, peso 700, bordo 2px `accent`, raggio 4px, altezza minima 48px, padding 0.7rem 1.25rem. Hover `accent-hover` (fondo e bordo). È sempre e solo Email.
- **Secondary** (`.btn`): fondo `paper`, testo e bordo 2px `ink`; hover invertito (fondo `ink`, testo `paper`). WhatsApp e LinkedIn, alla pari, con una freccia SVG di 12px per il link esterno e testo `sr-only` "(si apre in una nuova scheda)".
- Active: abbassamento di 1px. Focus: anello globale di 3px `ink` con offset 3px. Nessuno stato disabled.
- **Sulle fasce scure** (`.section-ink .btn`): il principale diventa bianco pieno con testo `ink` (hover `selection`), i secondari contorno e testo bianchi (hover pieno bianco, testo `ink`). `accent` su `ink` non si distinguerebbe dal fondo.
- **Link testuale** (`.link`): peso 700, testo `accent`, sottolineatura 2px (la sottolineatura resta: con Carta e nero è il segno che distingue il link dal testo); per esempio il link a LinkedIn nella testata dei Progetti.

### Hero
- **Titolo** (`.hero-title`): `h1` in due righe (`.hero-premise` in 700 `ink-2`, `.hero-claim` in `ink`), Display.
- **Identità** (`.hero-id`): foto (`.hero-photo`, `public/antonio.webp` 320×320, mostrata a 64px tonda su fondo `chip`, `alt` vuoto perché il nome è scritto accanto) e nome con ruolo. La foto accompagna il nome e non va ingrandita né spostata in apertura.
- Testo (36rem) e azioni di contatto; fascia clienti sotto.

### Metodo
Il Metodo sta su una fascia `ink` a tutta larghezza: è il punto più forte della pagina. Dal 2026-12-19 non è più una sequenza di passi con catena e principi (giudicata troppo lunga): è **la revisione di una modifica come su GitHub**, perché il metodo è proprio quello, l'AI propone il codice e Antonio lo rivede. È un'eccezione voluta alla regola "niente estratti di file": la scheda è chiara e non un editor scuro, il codice sono sei righe di esempio e il senso sta nei commenti, scritti a parole per chi non legge il codice.
- **Disposizione** (`.method`): a sinistra, fermi mentre la pagina scorre, titolo e una frase (`.method-head`, testo 1.1875rem `on-ink-2`, 34ch, "Spec-Driven Development" mai spezzato); a destra la scheda (41rem). Sotto i 960px una colonna, titolo sopra.
- **Scheda** (`.review`): fondo `paper`, testo `ink`, raggio 6px, nessuna ombra; si legge come una schermata appoggiata sulla fascia. Contenuto e codice in `method.review` di `content.ts`.
- **Eventi** (`.event`): avatar da 28px e frase ("**Antonio** ha scritto la specifica", "**Agente AI** ha proposto le modifiche", poi "ha tolto la riga scartata" e "ha approvato la modifica"), uniti da un filo di 2px `rule` come nella conversazione di una pull request. Antonio ha la sua foto; l'agente AI un cerchio tratteggiato 1.5px `ink-2` con "AI" in Mono: è una proposta, la differenza si legge senza colore. La specifica sta in un riquadro `tint` (600); l'approvazione chiude con "Pronta per il rilascio" pieno `ok` con il segno di revisione.
- **File** (`.diff-file`): intestazione `tint` con il nome del file e il conteggio `+2 −1` (`ok` / `no`), poi le righe in Mono 0.8125rem: due colonne di numeri di riga, il segno, il codice. Aggiunte su `ok-wash`, tolte su `no-wash`, con la colonna dei numeri un poco più carica. Il rientro è una tabulazione (4 spazi, 2 su telefono); le righe lunghe vanno a capo invece di scorrere.
- **Commenti** (`.diff-comment`): sotto la riga che commentano, riquadro `paper` con bordo 1px `rule`, avatar da 22px, nome ed esito: "Approvato" (`ok` su `ok-wash`) o "Scartato" (`no` su `no-wash`), Caption 700 con il segno di revisione. La riga scartata resta barrata in `no`. È l'unico punto del sito dove compaiono verde e rosso.

### Servizi
Dal 2026-12-19 un **bento** come quello di riferimento indicato da Matteo (21st.dev, "animated bento features"): prima i servizi erano un elenco con il titolo fermo a lato, lo stesso effetto allo scorrimento del Metodo. Sezione su `tint`, titolo centrato, schede `paper` con bordo 1px `rule` e raggio 12px (più morbido del resto del sito, come nel riferimento), senza ombre. Ogni scheda (`.bento-card`) apre con un'**illustrazione animata** alta 14rem (`.art`, `aria-hidden`), poi il titolo (`h3` 1.25rem 800), per chi è (0.875rem 700 `ink-2`) e il testo `ink-2`. Le scritte delle illustrazioni sono in `services[].art` di `content.ts`, tutte di esempio.
- **Colori:** solo dalla palette, così le illustrazioni la seguono: `accent` con `on-accent` per gli elementi pieni (l'app, il pulsante, il team, le etichette kt), `ink` per la domanda, due tinte dell'azione, `--halo` (18% su carta, gli aloni) e `--soft` (8%, l'arco). Dal 2026-12-19, per dare colore come nel riferimento, ogni palette ha anche **quattro colori delle illustrazioni** (`--art-1…4`, usati solo qui e assegnati a giro): tessere delle tecnologie piene con il simbolo bianco; documenti, riferimenti, store e voci del team come pillole con la tinta chiara del colore (12%), bordo al 30% e testo scuro dello stesso colore; i fili del team percorsi dal colore della loro voce. Niente verde né rosso, che restano ad Approvato e Scartato; ogni colore regge il testo sulla sua tinta e il bianco sopra oltre 4.5:1 in tutte e cinque le palette. Carta e nero: marrone #7a5634, petrolio spento #3d6670, prugna #6b4f80, mattone #8a4646. Simboli a tratto da Lucide (`sections/glyph.ts`), icone delle tecnologie come maschere (anche Apple per iOS, da Simple Icons).
- **Sviluppo di app Android** (`stack`): l'app Android al centro, piena `accent` con alone `--halo`, e dietro un nastro di tessere `ink` con le tecnologie che scorre e sfuma ai lati (unica sfumatura del sito: è una maschera, non un colore).
- **Aggiornamento** (`migrate`): "L'app resta pubblicabile" con un punto `accent`, e quattro parti dell'app che passano da `java` (grigio) a `kt` (pieno `accent`) una alla volta, ognuna con la sua spunta.
- **Prima versione** (`launch`): il cursore arriva sul pulsante "Pubblica la prima versione" e clicca; compaiono Android e iOS con la spunta.
- **AI nei sistemi aziendali** (`docs`, larga): un arco a due tinte con i documenti attorno, che ondeggiano (nascosti sotto i 960px, dove finirebbero sopra la chat), e al centro una domanda, i puntini di chi scrive e la risposta con la fonte e chi può vederla.
- **Affiancamento** (`team`, larga): il team al centro, con "Attività" e "Istruzioni" che entrano e "Verifica" e "Rilascio" che escono, lungo fili `rule` percorsi da un tratto `accent`; l'alone del team respira. Le misure seguono la larghezza della scheda (unità `cqw`).

**Fascia dell'invito** (`.cta-band`): a tutta larghezza su `accent`, padding 4.5rem (3.5rem sotto i 600px). Una frase in 800 `on-ink` (clamp(1.875rem, 3.6vw, 3rem), al massimo 22ch, è un paragrafo e non un titolo), sotto un testo a 1.125rem `on-accent-2` (52ch), a destra l'unico invito al contatto della sezione: pulsante bianco pieno con testo `accent`, hover `ink` con testo bianco. Anello di focus bianco. Testi in `servicesBand` di `content.ts`.

### Progetti
Dal 2026-12-19 sulla linea dei Servizi (giudizio di Matteo: la sezione non era più in linea, i Servizi sì; riferimenti visivi indicati da lui: "interactive image accordion" e "testimonial switcher" di 21st.dev). Provate tre composizioni (fisarmonica, switcher, bento) e tre illustrazioni (orbita, specifica, mosaico): scelti lo **switcher** e l'**orbita**. I progetti precedenti (prima elencati in breve sotto) sono tolti, anche da `content.ts`.

Una scheda (`.sw`): fondo `paper` sulla sezione `tint`, bordo 1px `rule`, raggio 12px.
- **Illustrazione** (`.pj-art`, `aria-hidden`, a sinistra): fondo tinto del colore del progetto (`color` in `content.ts`, preso dal fondo della sua icona; senza colore, `ink`): `--pj-bg` al 9% su carta, `--pj-halo` al 18% per l'alone, `--pj-line` al 30% per anelli e bordi, `--pj-text` (78% del colore con `ink`) per i simboli. Al centro l'**icona dell'app** (`.pj-app`, clamp(72px, 26cqmin, 120px), raggio 22% come le icone degli store, alone di 12px); attorno **due anelli** (raggio 27cqmin pieno, 42cqmin tratteggiato) con le **tecnologie dello stack** che hanno un'icona, metà per anello, in gettoni tondi `paper` con bordo `--pj-line` e il simbolo in `--pj-text`. Le misure seguono il riquadro (`container-type: size`, unità `cqmin`). È **l'unico punto in cui entrano i colori dei clienti**: dentro la scheda, mai come fondi di sezione, testi o filetti.
- **Dettagli** (`.sw-panel`, a destra, padding 2.75rem): nome (`h3`, 800, clamp(2.25rem, 3.4vw, 2.75rem)), anni (700 `ink`, cifre tabulari) · ambito in `ink-2`, descrizione `ink-2` (60ch), eventuali risultati, poi i dati (`.facts`: Ruolo, Stack come tag con le icone, Temi, Sito) in fondo sotto un filetto `rule`.
- **Schede** (`.sw-tabs`, sotto, dopo un filetto `rule`): schede ARIA (`tablist`, frecce, Inizio e Fine con attivazione automatica), una per progetto con icona (44px), nome 800 e anni; bordo 1px `rule`, raggio 10px, hover bordo `--pj-line`; la scelta su `--pj-bg` con l'alone dell'icona. Sotto i 600px solo l'icona (48px), come miniature, e il nome resta ai lettori di schermo. Le icone sono file quadrati da 256px in `public/projects/`; senza icona, l'iniziale su fondo del colore.
- **Stampa:** illustrazione e schede spariscono e i progetti vanno uno sotto l'altro.

### Percorso
Una linea del tempo (`.career`): linea verticale di 2px `rule` e un nodo di 16px per azienda (`.career-item`), **pieno `ink` se il lavoro è in corso** (gli anni arrivano a "oggi") e **vuoto con bordo `ink-2` se è concluso**: lo stesso segno dello stack nel tempo. Per ogni azienda: nome (`h3`, 800) e anni (700, cifre tabulari) sulla stessa riga; ruolo in 700 (o, per più ruoli nella stessa azienda, un elenco con il ruolo in 700 e gli anni in `ink-2`), luogo in 0.9375rem `ink-2`, poi una riga su cosa facevo (`ink-2`, 62ch). Dati da LinkedIn, solo ruoli reali; con l'elenco vuoto la sezione e la sua voce di menu non compaiono.

### Chips: tag dello stack
`.tools li`: Mono 0.8125rem, fondo `paper`, bordo 1px `rule`, raggio 3px, padding 0.15rem 0.5rem, gap 0.4rem. Usati nei progetti e nelle aree di competenza. Prima del nome, l'**icona della tecnologia** (`.tool-icon`, 14px, decorativa), **a un colore**: la forma viene dal file usato come maschera CSS e il colore dal testo, quindi nera sulla carta e bianca sulle fasce scure, e segue la palette (scelta del 2026-12-19: bianco e nero, al posto dei colori dei marchi). Ogni tecnologia nominata ha la sua icona (lo verifica un test): marchi da Simple Icons (CC0), Java e MySQL da Devicon (MIT); pratiche e librerie senza un marchio libero hanno un simbolo di Lucide (ISC) che richiama il loro logo o l'idea (Dagger un pugnale, Espresso una tazzina, Mockito un cocktail, Dropwizard una bacchetta, MVVM i livelli, REST API le due frecce, TDD la provetta, CI/CD il ciclo infinito, Coroutines la biforcazione). File in `public/tech/`, abbinati al nome in `techIcons` di `content.ts`.

### Competenze
Aree (`.area`) con filetto superiore di 2px `ink`, titolo, testo (60ch) e tag dello stack.

**Lo stack nel tempo** (`.timeline`), sotto le aree: sottotitolo `h3` Title, legenda (campioni 1.5rem × 0.625rem) e una riga per tecnologia (`.tl-row`, filetto `rule`, hover su `chip`): icona della tecnologia (16px; uno spazio vuoto della stessa misura se non c'è, così i nomi restano allineati) e nome in 700, binario con la barra (alta 0.75rem, raggio 2px) e anni in Small `ink-2` con cifre tabulari, allineati a destra e mai a capo. Una colonna per anno, dal primo anno di `stackTimeline` all'anno della build. **In uso oggi**: barra piena `ink`; **esperienza precedente**: solo contorno 1.5px `ink-2` su `paper`. La differenza sta nel riempimento e non nel colore, quindi si legge anche senza distinguere i colori e in stampa. Righe verticali `rule` a ogni etichetta dell'asse (ogni due anni; sotto i 600px solo una ogni quattro anni ha il testo). Il nome dei progetti dove ho usato la tecnologia è nel `title` della riga e nel testo per i lettori di schermo. Colonne: 11.5rem / 1fr / 7rem, sotto i 600px 7.25rem / 1fr / 5.25rem.

### Logo
`public/logo.svg` (436 x 280) è il nastro in bianco e nero: corpo #141414, piega #000000 e diagonale grigia #7a7a7a, gli stessi valori di `--logo-ink`, `--logo-fold` e `--logo-accent`. Il disegno originale in blu (#191970, #101044, #0000ff) resta come palette "Blu notte e blu" nella barra.
- **Header:** prima del nome, alto 24px, gap 0.6rem, decorativo (il nome scritto accanto fa da testo del link).
- **Footer:** marchio di 18px prima delle voci.
- Nell'header e nel footer il logo è scritto nella pagina (`src/app/logo.ts`, `<svg appLogo>`, `aria-hidden`), con i colori presi da `--logo-ink`, `--logo-fold` e `--logo-accent`: gli stessi di `public/logo.svg`, che resta il file per la 404 e le icone.

**Barra delle palette (strumento di sviluppo, dal 2026-12-19).** Una barra in basso (`src/app/sections/palette-bar.ts`) prova cinque palette sul sito vero: Carta e nero (quella del sito), blu notte e blu (il logo originale), vermiglio, grafite e giallo, bosco e arancio. Compare solo in locale o con `?colori` nell'indirizzo; i valori sono i blocchi `html[data-colore]` di `styles.scss`, che sovrascrivono `:root`. Se la palette del sito cambia, i nuovi valori vanno in `:root` e in questo file, e vanno ridisegnati logo, 404, icone e immagine social.
- **404:** sopra il titolo, 36px. Sotto il testo due pulsanti: "Pagina iniziale" pieno `accent` e "Contatti" (`/#contatti`) a contorno `ink`, per chi arriva da un link vecchio e vuole scrivere.
- **Icone:** `favicon.svg` (stesso disegno su un riquadro bianco arrotondato, che lo tiene leggibile anche sulle barre delle schede scure), `favicon.ico` (16/32/48 px, di riserva) e `apple-touch-icon.png` (180px su bianco), tutte generate dal logo.
- **Immagine social** — `og-image.png` (1200×630) riprende il titolo dell’hero su bianco. Logo e nome in alto, prima frase in `ink-2` e seconda in `ink`. Un filetto di 2px separa il titolo dal ruolo e da “Kotlin · Android · AI”.

### Navigation
Header fisso, bianco pieno, alto 64px; filetto `rule` dopo lo scroll (transizione 0.2s). Brand a sinistra (logo e nome, 800, 1.0625rem); link in Label `ink-2`, hover `ink`; la sezione visibile riceve `aria-current="location"` e si mostra in `ink` con sottolineatura di 2px `accent`. "Contatti" è un pulsante a contorno di 2px `accent` con testo `accent` (raggio 4px, alto almeno 44px), pieno `accent` con testo bianco in hover e quando è la sezione corrente (in fondo alla pagina è sempre la corrente). Ogni voce porta alla sezione con lo stesso nome (Metodo, Servizi, Progetti, Percorso se presente, Competenze), più Contatti; i titoli delle sezioni contengono la parola della voce. Sotto i 960px, a menu chiuso, la sezione corrente compare accanto al brand (`.nav-current`, Label `ink-2` dopo una barra `rule`, `aria-hidden` perché `aria-current` resta sul link); sotto i 600px, quando c'è una sezione corrente, il nome del brand resta solo per i lettori di schermo e lo spazio va alla sezione. I link diventano un pannello a tendina su `paper` con righe separate da filetti e chiuso in basso da un filetto di 2px `ink`, che lo stacca dalla pagina, aperto da un pulsante di 44px con `aria-expanded`: all'apertura il focus va sul primo link; Esc chiude e riporta il focus sul pulsante; il clic su un link, un clic fuori dalla barra o lo scroll chiudono.

### Contatti
Fascia `ink` di chiusura: `h2` Closing in `on-ink`, testo `on-ink-2` a 1.125rem, e le stesse azioni dell'hero nella variante per le fasce (`app-contact-actions`, sempre Email, WhatsApp, LinkedIn in quest'ordine), senza ripetere l'indirizzo in chiaro: basta il pulsante Email. Sotto i 600px Email occupa tutta la riga, WhatsApp e LinkedIn dividono la seconda a metà.

### Fascia clienti
Una fila di riquadri, uno per cliente, con il solo logo al centro: nessuna etichetta e nessun nome scritto (il nome è nel testo alternativo del logo, l'elenco ha `aria-label` "Hanno lavorato con me"). Riquadri di pari larghezza a tutta larghezza del contenitore, alti clamp(84px, 7.6vw, 110px), divisi da filetti verticali di 1px `rule`, senza filetti sopra e sotto.
- **Logo:** stesso peso visivo per tutti. `--logo` (clamp(32px, 3.3vw, 44px)) è il lato di un logo quadrato; dal rapporto larghezza / altezza (`aspect` in `content.ts`) l'altezza scende con `aspect^0.35` e la larghezza cresce con `aspect^0.65` (con l'area uguale le scritte larghe diventerebbero troppo basse). In scala di grigi all'80% di opacità; l'icona di Stadeo ha gli angoli al 22%. I clienti senza logo mostrano il nome in 700 `ink-2`.
- **Hover:** logo a colori pieni e riquadro su `tint` (0.35s).
- **Sotto i 760px:** due righe da quattro riquadri alti 76px, con filetti verticali tra le colonne e orizzontali tra le righe.

### Footer
Fuori da `<main>`, subito sotto la fascia dei Contatti (senza filetto): marchio del logo (18px) e poi, in Small 400 `ink-2`, una riga con anno e nome, ruolo, luogo ed eventuale P.IVA; il ruolo è una voce sola che va a capo solo tra le sue parti, le altre restano intere. Sotto i 960px le voci vanno una per riga senza separatori, così nessun "·" resta isolato; sotto i 600px anche le parti del ruolo vanno una per riga.

### Motion
Tutto con `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease`), solo su schermo e solo con `prefers-reduced-motion: no-preference`. Il movimento racconta il metodo, non decora.
- **Al caricamento:** la prima riga del titolo entra (0.6s, opacità, 0.3em di salita, sfocatura da 6px) a 50ms, la seconda (0.7s) a 350ms; poi salgono di 14px in sequenza persona (0.7s), testo (0.8s), contatti (0.9s) e clienti (1s).
- **Momento principale, il Metodo:** quando la scheda entra nello schermo la revisione si svolge in ordine, un pezzo ogni 320ms (0.5s, 14px di salita): specifica, proposta, file, i due commenti con l'esito che compare con una leggera scala, poi la riga scartata si barra, l'AI la toglie e arriva l'approvazione, con "Pronta per il rilascio" che compare per ultimo.
- **Percorso:** la linea del tempo si disegna dall'alto (`scaleY`, 1.4s) e ogni azienda entra con 14px di salita mentre il suo nodo compare con una scala.
- **Lo stack nel tempo:** le barre crescono da sinistra (`scaleX`, 0.8s, 70ms tra le righe).
- **Servizi:** quando il bento entra nello schermo le schede salgono di 14px una dopo l'altra (0.6s, 90ms tra l'una e l'altra) e le illustrazioni partono e girano in ciclo: il nastro delle tecnologie in 18s, le parti java→kt in 9s, il clic e i due store in 6s, domanda e risposta in 9s, i fili del team in 2.4s. Con movimento ridotto, o prima dell'arrivo nello schermo, mostrano il risultato finale fermo.
- **Progetti:** la scheda entra con 14px di salita (0.6s). Nel progetto scelto l'icona compare con una scala da 0.82 (0.7s), gli anelli in dissolvenza e i gettoni uno dopo l'altro (70ms); poi gli anelli girano piano in versi opposti (48s e 72s per giro) con i gettoni sempre dritti, e ogni 3.2s un'onda parte dall'icona. Al cambio di progetto illustrazione e dettagli passano in dissolvenza. Si muove solo l'illustrazione del progetto scelto.
- **Meccanica:** `reveal.ts` mette `motion` su `<html>` e `in` sugli elementi quando entrano nello schermo (IntersectionObserver, una volta sola). Il contenuto è visibile di default: senza JavaScript, in stampa o con movimento ridotto la pagina è ferma e completa. Scroll morbido sulle ancore. Con `prefers-reduced-motion: reduce` animazioni e transizioni sono disattivate.

## Do's and Don'ts

### Do:
- **Do** usare `ok` (#0a7d4f) e `no` (#c62828), con i loro `-wash` e `-line`, solo per commentare una decisione approvata o scartata: la revisione del Metodo.
- **Do** aprire ogni sezione con l'`h2` (Headline, 800, -0.035em) senza nulla sopra.
- **Do** spiegare il metodo per chi non è tecnico: chi fa cosa, e perché; nella revisione il senso sta nei commenti, scritti a parole, e il nome Spec-Driven Development compare solo dopo la spiegazione. I dettagli tecnici stanno nei tag dello stack dei progetti e delle competenze.
- **Do** usare `accent` (#141414) per le azioni, riconoscibili dalla forma: pulsante principale pieno, "Contatti", link testuali sottolineati, voce di menu corrente.
- **Do** tenere Email come pulsante pieno `accent` delle azioni di contatto e WhatsApp e LinkedIn come pulsanti secondari alla pari, senza indirizzo in chiaro né pulsante di copia; ogni invito al contatto porta a `#contatti`.
- **Do** costruire la struttura con filetti (1px `rule`, 2px `ink`) e l'alternanza dei fondi (Metodo fascia `ink`, Servizi tinta con la fascia `accent` in fondo, Progetti tinta, Percorso carta, Competenze tinta, Contatti fascia `ink`; senza Percorso, Competenze torna carta).
- **Do** dare a ogni sezione una composizione sua: se una sezione nuova ripete la forma di un'altra, la pagina torna monotona.
- **Do** usare le variabili di `:root` (`--paper`, `--tint`, `--ink`, `--ink-2`, `--rule`, `--chip`, `--selection`, `--accent`, `--accent-hover`, `--ok*`, `--no*`, `--on-ink`, `--on-ink-2`, `--rule-ink`, `--on-accent`, `--on-accent-2`, `--accent-text`, `--sans`, `--mono`, `--ease`, `--header-h`) invece di valori scritti a mano.
- **Do** mantenere pulsanti alti almeno 48px, il toggle del menu a 44px, il focus a 3px `ink` e lo stato finale statico con `prefers-reduced-motion`.
- **Do** scrivere in registro impersonale verso il visitatore e in prima persona per Antonio.

### Don't:
- **Don't** usare gradienti, aloni, `box-shadow` o `backdrop-filter`, né sezioni scure oltre alle due fasce `ink` (Metodo e Contatti).
- **Don't** usare `accent` sulle fasce `ink`: lì l'azione principale è bianca.
- **Don't** dare al sito un colore proprio su titoli, fondi di sezione o decorazioni: il colore viene dai progetti, dalle illustrazioni dei Servizi e dagli esiti della revisione.
- **Don't** ricolorare, deformare o ingrandire il logo come decorazione di sezione.
- **Don't** usare il verde o il rosso come decorazione, accento di marca o stato generico.
- **Don't** mettere occhielli, kicker o etichette sopra i titoli.
- **Don't** dare a un elemento tinto una barra colorata su un solo lato: il bordo è sempre pieno.
- **Don't** usare JetBrains Mono fuori dai tag dello stack.
- **Don't** mostrare file di regole, estratti di specifiche o gergo da sviluppatore nel racconto del metodo.
- **Don't** mettere la foto in primo piano (apertura, grande formato, sfondo di sezione).
- **Don't** riprodurre il costume da IDE (finestra scura, tre pallini, terminali o chat finte) né il kit landing AI (statistiche, card fluttuanti, pillole).
- **Don't** superare 4px di raggio su controlli e superfici.
