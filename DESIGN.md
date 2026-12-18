---
name: Antonio Iovine
description: Sito one-page di un Software Engineer Backend & Mobile; una persona e un metodo raccontati in linguaggio semplice, per chi cerca un freelance.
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
    fontSize: "clamp(2.3rem, 5.2vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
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
  lg: "12px"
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
    padding: "6.5rem 0 5.5rem"
---

# Design System: Antonio Iovine

## Overview

**Creative North Star: "Una persona, un metodo"**

Il sito presenta una persona a chi cerca un freelance, anche senza essere tecnico. Il messaggio centrale resta lo stesso (l'AI genera codice, l'esperienza decide cosa arriva agli utenti), ma si dice a parole e non si mette in scena: niente gettoni, barrature o estratti di file. Il titolo è una frase in due righe, la prima in secondo piano; sotto, chi sono (con una foto piccola, che accompagna il nome senza prendersi la scena), cosa faccio e come contattarmi. Il Metodo racconta chi fa cosa in ogni passo ("Decido io" / "Propone l'AI"), i Progetti e il Percorso danno la prova.

La palette viene dal logo (`public/logo.svg`): l'inchiostro e i neutri sono l'indaco del logo, scurito o quasi bianco; il viola del logo è il colore delle azioni (Email, Contatti, link, voce di menu corrente) e non fa altro. Verde significa approvato, rosso significa scartato, e compaiono solo negli esiti della verifica del Metodo. Il gradiente e il ciano vivono solo dentro il logo. La gerarchia la fanno il peso tipografico (Schibsted Grotesk fino a 800) e i filetti, non il colore né la profondità: niente gradienti, aloni, ombre, sezioni scure. Il monospazio (JetBrains Mono) resta solo nei tag dello stack.

Anti-riferimenti confermati: il kit landing "AI-SaaS" (gradiente viola-azzurro steso sulla pagina, alone, statistiche gonfiate, card fluttuanti), il costume da IDE (finestre di editor scure, terminali finti) e, dal primo redesign, il sito "troppo tecnico" che mostrava file di regole a chi cerca un professionista. Riferimento di linea (non di aspetto): siti personali che mettono al centro la persona, il percorso e un metodo spiegato a parole. Il tono è quello di un professionista che si presenta: chiaro, sobrio, verificabile.

**Key Characteristics:**
- Carta bianca (`paper`) e inchiostro indaco notte (`ink`); sezioni alternate appena tinte d'indaco (`tint`), mai scure.
- Viola del logo (`accent`) solo per le azioni; il logo, con il suo gradiente e il ciano, nell'header, nel footer, nella 404, nelle icone e nell'immagine social.
- Verde (`ok`) e rosso (`no`) con funzione unica: gli esiti Approvato e Scartato del passo Verifica.
- Titolo in due righe a scala display, che entra al caricamento seguito da persona, testo, contatti e clienti.
- Foto piccola (64px, tonda) accanto al nome, mai in primo piano.
- Filetti di 1px (`rule`) e di 2px in inchiostro come struttura; angoli quasi vivi (2–4px).
- Monospazio solo per i tag dello stack.

## Colors

Una carta bianca, un inchiostro e dei neutri presi dall'indaco del logo, il viola del logo per le azioni e due colori di giudizio che non fanno altro.

### Primary
- **Inchiostro indaco** (#181335, `ink`): testo principale, titoli (la seconda riga dell'`h1`), contorni dei pulsanti secondari e loro hover pieno, filetti di 2px sopra passi, aree e contatti, anello di focus.
- **Viola azione** (#6035ff, `accent`): il viola del logo. Pulsante principale pieno (Email, anche nella 404), "Contatti" nell'header (contorno e testo, pieno in hover e quando è la sezione corrente), link testuali (`.link`), sottolineatura della voce di menu corrente. Testo bianco sopra: 6,1:1.
- **Viola in hover** (#4a22e0, `accent-hover`): solo l'hover del pulsante principale.
- **Colori del logo** (#6035ff–#6a4cff, #30189f–#3820b8, ciano #18b6ff–#00c8f8): solo dentro `logo.svg` e le icone derivate. Il ciano su bianco è 2,3:1 e non si usa mai per testo, bordi o focus.

### Secondary
- **Approvato** (#0a7d4f, `ok`): testo e segno di spunta dell'esito "Approvato" nel passo Verifica, su **Velo approvato** (#e6f3ec, `ok-wash`) con bordo **Filo approvato** (#a9d3bd, `ok-line`).

### Tertiary
- **Scartato** (#c62828, `no`): testo e segno a croce dell'esito "Scartato" nel passo Verifica, su **Velo scartato** (#fbeceb, `no-wash`) con bordo **Filo scartato** (#eeb9b6, `no-line`).

### Neutral
- **Carta** (#ffffff, `paper`): sfondo della pagina, dell'header, dei pulsanti secondari, dei cartellini "Decido io" e dei tag dello stack. È anche il `theme-color`.
- **Indaco sezione** (#f7f6fb, `tint`): sezioni alternate (Metodo, Progetti e, quando c'è il Percorso, Competenze).
- **Inchiostro secondario** (#575170, `ink-2`): prima riga dell'`h1`, paragrafi, didascalie, filetto tratteggiato del passo dell'AI, link di navigazione a riposo, cartellini del registro, footer, colore della scrollbar. Saturazione bassa: sul testo lungo un blu-viola più saturo affatica e somiglia a un link.
- **Filo** (#e1dfec, `rule`): filetti tra righe e sopra i principi, bordo dell'header dopo lo scroll, bordi dei tag dello stack.
- **Gettone** (#efeef7, `chip`): fondo del cartellino "Propone l'AI" e segnaposto della foto mentre carica.
- **Selezione** (#ded8fd, `selection`): solo `::selection`.

### Named Rules
**La Regola del Giudizio.** Verde vuol dire approvato, rosso vuol dire scartato, e nient'altro. Ogni uso di `ok` o `no` deve commentare una decisione di revisione (oggi solo gli esiti del passo Verifica); un uso decorativo è un errore.

**La Regola dell'Azione.** Il viola (`accent`) indica dove si agisce: pulsante principale, "Contatti", link, voce corrente. Mai su titoli, fondi di sezione, filetti o decorazioni.

**La Regola del Logo.** Il gradiente e il ciano esistono solo dentro il logo. Il logo compare nell'header (24px di altezza, accanto al nome, `alt` vuoto perché il nome è scritto), nel footer (18px), nella 404 (36px), nelle icone e nell'immagine social; mai ingrandito come decorazione di sezione.

**La Regola della Carta.** Niente gradienti, aloni o sezioni scure nella pagina. L'unica variazione di fondo tra sezioni è `tint`.

## Typography

**Display e testo:** Schibsted Grotesk (variabile 400–900, self-hosted, OFL), fallback system-ui, -apple-system, Segoe UI, Roboto. Un grotesk editoriale stretto, che a peso 800 con tracking negativo regge il titolo a scala display senza sembrare un prodotto SaaS.

**Mono:** JetBrains Mono (variabile 100–800, self-hosted, OFL), fallback ui-monospace, Cascadia Code, Consolas. Riservato ai tag dello stack.

Entrambi i font sono in `public/fonts` in due sottoinsiemi (latin, latin-ext) con `font-display: swap`; i due file latin sono precaricati in `index.html`.

### Hierarchy
- **Display** (800, clamp(2.3rem, 5.2vw, 4.75rem), 1.04, -0.035em, larghezza massima 21ch): solo l'`h1` dell'hero. La prima riga ("L'AI genera codice.") è a peso 700 in `ink-2`, la seconda in `ink`: la premessa resta in secondo piano, la tesi in primo.
- **Display compatto** (800, clamp(2rem, 6vw, 3rem), 1.1, -0.03em): solo l'`h1` della pagina 404.
- **Headline** (800, clamp(1.9rem, 3.2vw, 2.75rem), 1.1, -0.03em): `h2` di sezione e del blocco contatti.
- **Name** (800, 1.5rem, 1.2, -0.02em; 1.25rem sotto i 600px): il nome accanto alla foto nell'hero; il ruolo sotto è **Subtitle** (600, 1rem) in `ink-2`.
- **Title** (700, 1.25rem, 1.15, -0.02em): `h3` di passi, progetti, percorso, aree e servizi; i titoli dei principi (`h4`) a 1.125rem.
- **Lead** (400, 1.125rem, 1.6): sottotitolo delle testate di sezione.
- **Body** (400, 1.0625rem, 1.6, misura 36rem nelle righe e nel testo dell'hero): testo corrente; anche brand dell'header (800).
- **Label** (600, 0.9375rem): link di navigazione, cartellini del registro, liste fatti.
- **Small** (600, 0.875rem): intestazione della fascia clienti; footer a 400.
- **Caption** (700, 0.8125rem): cartellini di responsabilità del Metodo ed esiti della verifica.
- **Mono** (400, 0.8125rem, 1.55): tag dello stack.

### Named Rules
**La Regola del Monospazio.** JetBrains Mono compare solo nei tag dello stack. Titoli, cartellini, esiti, testo corrente e pulsanti restano in Schibsted Grotesk: chi non è tecnico non deve leggere "codice".

**La Regola senza Occhiello.** Nessuna etichetta, occhiello o kicker sopra i titoli. Ogni sezione si apre direttamente con l'`h2`, al massimo seguito da un paragrafo Lead. Un solo `h1`: le due righe del titolo dell'hero.

## Layout

- Contenitore `min(1200px, 100% - 3rem)`; header fisso alto 64px (`--header-h`) con `scroll-padding-top` di 64px, così dopo un salto non resta visibile la sezione precedente.
- Sezioni con padding 6.5rem sopra e 5.5rem sotto (4.5rem / 4rem sotto i 600px); testata di sezione larga al massimo 46rem con 3rem di distacco.
- Ordine delle sezioni: hero, Metodo (con i principi), Servizi, Progetti, Percorso (solo se ci sono dati), Competenze, Contatti.
- Hero: titolo a tutta larghezza (al massimo 21ch); 3.5rem sotto, filetto `rule` e piede a due colonne (foto e nome, poi testo di 36rem a sinistra; azioni, larghe al massimo 30rem e con i tre pulsanti di pari larghezza, a destra); fascia clienti 3rem più in basso.
- Metodo: 4 card in fila (gap 1rem), catena delle consegne 1.75rem sotto. A 5rem, "Come lavoro" in righe `1fr / 1.25fr`. Card 2×2 sotto i 960px, una colonna sotto i 600px.
- Registro (Progetti, Servizi, Percorso): righe `13rem / 1fr` con gap 0.75rem 2.5rem e padding 1.75rem, filetto sopra ogni riga e sotto l'ultima. Nei Progetti le righe compatte dei progetti precedenti hanno padding 0.9rem, sotto un sottotitolo a 3rem di distanza.
- Competenze: due colonne (gap 2.5rem 4rem).
- Contatti: filetto di 2px in inchiostro, testo a sinistra e azioni a destra allineate in basso.
- **960px:** le griglie a due colonne passano a una (piede dell'hero, contatti, aree); le card del Metodo vanno in 2×2 e le righe di "Come lavoro" su una colonna; il piede dell'hero diventa nome, testo, azioni (prima la presentazione, poi il contatto; "Contatti" resta sempre visibile nell'header); l'etichetta della fascia clienti va sopra i loghi, in griglia da tre; il footer va una voce per riga; accanto al brand compare la sezione corrente; compare il menu a scomparsa.
- **600px:** passi e registro a una colonna (il cartellino del registro diventa una riga in linea); foto a 56px; la fascia clienti sale subito dopo il titolo, prima di nome, testo e azioni (la prova più rapida per chi arriva dal telefono); azioni in griglia a due colonne con Email a tutta larghezza sopra WhatsApp e LinkedIn affiancati; loghi dei clienti in griglia da due; anche le parti del ruolo nel footer vanno una per riga.

## Elevation & Depth

Il sistema è **piatto**: nessuna `box-shadow`, nessun `backdrop-filter`, nessun alone. La profondità si costruisce solo con filetti (1px `rule`, 2px `ink`), con l'alternanza `paper` / `tint` e con i fondi tinti degli esiti della verifica. L'header resta bianco pieno e guadagna solo un filetto inferiore dopo 8px di scroll.

### Named Rules
**La Regola del Foglio.** Niente ombre, gradienti, glow o sezioni scure. Se un elemento deve emergere, lo fanno peso, filetto o un fondo tinto con significato.

## Shapes

Angoli quasi vivi e coerenti: 4px su pulsanti e pulsante Contatti dell'header; 3px sui piccoli cartellini (responsabilità, esiti, tag dello stack); 2px sull'anello di focus. Il cerchio (50%) è riservato alla foto, ai segni di revisione e ai punti elenco dei risultati.

### Named Rules
**La Regola del Bordo Pieno.** Gli elementi tinti hanno il bordo su tutti e quattro i lati; mai una barra laterale colorata su un solo lato.

## Components

### Buttons
Rettangoli decisi: il viola del logo per l'azione principale, inchiostro su carta per le altre.
- **Primary** (`.btn.btn-primary`): fondo `accent`, testo `paper`, peso 700, bordo 2px `accent`, raggio 4px, altezza minima 48px, padding 0.7rem 1.25rem. Hover `accent-hover` (fondo e bordo). È sempre e solo Email.
- **Secondary** (`.btn`): fondo `paper`, testo e bordo 2px `ink`; hover invertito (fondo `ink`, testo `paper`). WhatsApp e LinkedIn, alla pari, con una freccia SVG di 12px per il link esterno e testo `sr-only` "(si apre in una nuova scheda)".
- Active: abbassamento di 1px. Focus: anello globale di 3px `ink` con offset 3px. Nessuno stato disabled.
- **Link testuale** (`.link`): peso 700, testo `accent`, sottolineatura 2px (la sottolineatura resta: viola e inchiostro si distinguono soprattutto per luminosità); per esempio il link a LinkedIn nella testata dei Progetti.

### Hero
- **Titolo** (`.hero-title`): `h1` in due righe (`.hero-premise` in 700 `ink-2`, `.hero-claim` in `ink`), Display.
- **Identità** (`.hero-id`): foto (`.hero-photo`, `public/antonio.webp` 320×320, mostrata a 64px tonda su fondo `chip`, `alt` vuoto perché il nome è scritto accanto) e nome con ruolo. La foto accompagna il nome e non va ingrandita né spostata in apertura.
- Testo (36rem) e azioni di contatto; fascia clienti sotto.

### Metodo
- **Card del passo** (`.step`): una per passo, 4 in fila (gap 1rem), su `paper` con bordo 1px `rule` e raggio `lg` (12px, l'unico raggio ampio del sito: le card sono gli unici contenitori). Titolo preceduto dal numero del passo in `ink-2` (contatore CSS: l'ordine conta), testo `ink-2`.
- **Chi se ne occupa** (`.owner`): in fondo alla card, mai sopra il titolo; Caption 700 con un pallino da 10px: pieno `ink` per "Decido io", vuoto con bordo `ink-2` per "Propone l'AI".
- **Card dell'AI** (`.step-ai`): senza fondo (`tint` della sezione) e bordo tratteggiato 1.5px `ink-2`: è una proposta, non ancora approvata. La differenza si legge senza colore.
- **Esiti della verifica** (`.verdicts`): nella card Verifica, "Approvato" (`ok` su `ok-wash`) e "Scartato" (`no` su `no-wash`), senza bordo perché sono etichette e non pulsanti, Caption 700 con il segno di revisione da 18px, raggio 3px. È l'unico punto del sito dove compaiono verde e rosso.
- **Catena delle consegne** (`.outputs`): sotto le card, "Ogni passo consegna" (Caption 700 `ink-2`) e un elenco ordinato di etichette (0.875rem 700, `paper`, bordo `rule`, raggio 3px) unite da tratti `ink-2` di 1.5px; l'ultima, "Rilascio approvato", in `paper` su `ink`. Su telefono la catena è verticale.
- **Come lavoro** (`.principles`): sottotitolo (`h3`, 1rem, `ink-2`) e righe tra filetti `rule`: titolo `h4` a sinistra (800, clamp(1.25rem, 2vw, 1.5rem)), testo `ink-2` (60ch) a destra; una colonna sotto i 960px. Nessuna citazione di file o specifiche.

### Registro (Progetti, Servizi, Percorso)
Righe (`.ledger-row`) con cartellino a sinistra in Label `ink-2` (anni in 700 `ink` con cifre tabulari; o destinatario del servizio) e contenuto a destra (misura 36rem): titolo (link esterno se il progetto ha una pagina pubblica), testo, poi per i progetti la lista fatti (Stack come tag, Temi come testo). I servizi chiudono con un solo pulsante principale verso `#contatti`, dopo l'elenco.

Percorso: anni (e luogo) a sinistra; a destra azienda (`h3`), ruolo in 700 `ink` (o, per più ruoli nella stessa azienda, un elenco con il ruolo in 700 e gli anni in Label `ink-2`) e una riga su cosa facevo. Dati da LinkedIn, solo ruoli reali; con l'elenco vuoto la sezione e la sua voce di menu non compaiono.

Progetti: i primi `featuredProjects` (4) in righe complete; i precedenti sotto il sottotitolo "Progetti precedenti" (`h3`, 1rem, `ink-2`) in righe compatte (`.ledger-compact`): anni a sinistra, nome in 700 `ink` e ambito in `ink-2` sulla stessa riga.

### Chips: tag dello stack
`.tools li`: Mono 0.8125rem, fondo `paper`, bordo 1px `rule`, raggio 3px, padding 0.15rem 0.5rem, gap 0.4rem. Usati nei progetti e nelle aree di competenza.

### Competenze
Aree (`.area`) con filetto superiore di 2px `ink`, titolo, testo (60ch) e tag dello stack.

**Lo stack nel tempo** (`.timeline`), sotto le aree: sottotitolo `h3` Title, legenda (campioni 1.5rem × 0.625rem) e una riga per tecnologia (`.tl-row`, filetto `rule`, hover su `chip`): nome in 700, binario con la barra (alta 0.75rem, raggio 2px) e anni in Small `ink-2` con cifre tabulari, allineati a destra e mai a capo. Una colonna per anno, dal primo anno di `stackTimeline` all'anno della build. **In uso oggi**: barra piena `ink`; **esperienza precedente**: solo contorno 1.5px `ink-2` su `paper`. La differenza sta nel riempimento e non nel colore, quindi si legge anche senza distinguere i colori e in stampa. Righe verticali `rule` a ogni etichetta dell'asse (ogni due anni; sotto i 600px solo una ogni quattro anni ha il testo). Il nome dei progetti dove ho usato la tecnologia è nel `title` della riga e nel testo per i lettori di schermo. Colonne: 10rem / 1fr / 7rem, sotto i 600px 6rem / 1fr / 5.25rem.

### Logo
`public/logo.svg` (436×280): una "A" costruita da un nastro viola in gradiente (#6035ff–#6a4cff), una piega indaco (#30189f–#3820b8) e una barra ciano (#18b6ff–#00c8f8). Si usa così com'è, mai ricolorato, su fondo bianco:
- **Header:** prima del nome, alto 24px, gap 0.6rem, `alt=""` (il nome scritto accanto fa da testo del link).
- **Footer:** marchio di 18px prima delle voci.
- **404:** sopra il titolo, 36px. Sotto il testo due pulsanti: "Pagina iniziale" pieno `accent` e "Contatti" (`/#contatti`) a contorno `ink`, per chi arriva da un link vecchio e vuole scrivere.
- **Icone:** `favicon.svg` (stesso disegno su un riquadro bianco arrotondato, che lo tiene leggibile anche sulle barre delle schede scure), `favicon.ico` (16/32/48 px, di riserva) e `apple-touch-icon.png` (180px su bianco), tutte generate dal logo.
- **Immagine social:** (da rifare: mostra ancora il titolo del primo redesign) `og-image.png` 1200×630 su bianco: logo e nome in alto, le tre righe della revisione dei token (proposta, scartata barrata, approvata), filetto di 2px `ink` e in basso il ruolo in `ink-2` e "Kotlin · Android · AI" in `ink` 700 (il viola resta alle azioni). La riga scartata è a 46px contro i 60px delle altre, perché resti leggibile anche nell'anteprima ridotta di LinkedIn.

### Navigation
Header fisso, bianco pieno, alto 64px; filetto `rule` dopo lo scroll (transizione 0.2s). Brand a sinistra (logo e nome, 800, 1.0625rem); link in Label `ink-2`, hover `ink`; la sezione visibile riceve `aria-current="location"` e si mostra in `ink` con sottolineatura di 2px `accent`. "Contatti" è un pulsante a contorno di 2px `accent` con testo `accent` (raggio 4px, alto almeno 44px), pieno `accent` con testo bianco in hover e quando è la sezione corrente (in fondo alla pagina è sempre la corrente). Ogni voce porta alla sezione con lo stesso nome (Metodo, Servizi, Progetti, Percorso se presente, Competenze), più Contatti; i titoli delle sezioni contengono la parola della voce. Sotto i 960px, a menu chiuso, la sezione corrente compare accanto al brand (`.nav-current`, Label `ink-2` dopo una barra `rule`, `aria-hidden` perché `aria-current` resta sul link); sotto i 600px, quando c'è una sezione corrente, il nome del brand resta solo per i lettori di schermo e lo spazio va alla sezione. I link diventano un pannello a tendina su `paper` con righe separate da filetti e chiuso in basso da un filetto di 2px `ink`, che lo stacca dalla pagina, aperto da un pulsante di 44px con `aria-expanded`: all'apertura il focus va sul primo link; Esc chiude e riporta il focus sul pulsante; il clic su un link, un clic fuori dalla barra o lo scroll chiudono.

### Contatti
Blocco con filetto superiore di 2px `ink`: `h2` Headline, testo, e le stesse azioni dell'hero (`app-contact-actions`, sempre Email, WhatsApp, LinkedIn in quest'ordine), senza ripetere l'indirizzo in chiaro: basta il pulsante Email. Sotto i 600px Email occupa tutta la riga, WhatsApp e LinkedIn dividono la seconda a metà.

### Fascia clienti
"Hanno lavorato con me" in Small `ink-2` (accanto ai loghi su desktop, sopra sotto i 960px), poi loghi alti 32px (max 132px) in scala di grigi all'80% di opacità, a colori pieni in hover; i clienti senza logo come testo 700 `ink-2`.

### Footer
Fuori da `<main>`: filetto `rule`, marchio del logo (18px) e poi, in Small 400 `ink-2`, una riga con anno e nome, ruolo, luogo ed eventuale P.IVA; il ruolo è una voce sola che va a capo solo tra le sue parti, le altre restano intere. Sotto i 960px le voci vanno una per riga senza separatori, così nessun "·" resta isolato; sotto i 600px anche le parti del ruolo vanno una per riga.

### Motion
Tutto con `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease`), solo su schermo e solo con `prefers-reduced-motion: no-preference`. Il movimento racconta il metodo, non decora.
- **Al caricamento:** la prima riga del titolo entra (0.6s, opacità, 0.3em di salita, sfocatura da 6px) a 50ms, la seconda (0.7s) a 350ms; poi salgono di 14px in sequenza persona (0.7s), testo (0.8s), contatti (0.9s) e clienti (1s).
- **Momento principale, il Metodo:** quando le card entrano nello schermo arrivano in ordine (0.6s, 140ms tra l'una e l'altra), gli esiti della verifica compaiono con una leggera scala; poi la catena delle consegne si costruisce anello per anello (tratti che si disegnano con `scaleX`, in verticale `scaleY` su telefono) e l'ultimo anello, "Rilascio approvato", passa da `paper` a `ink` solo alla fine, come un'approvazione.
- **Lo stack nel tempo:** le barre crescono da sinistra (`scaleX`, 0.8s, 70ms tra le righe).
- **Registro:** ogni riga di Servizi, Progetti e Percorso entra con 14px di salita (0.55s).
- **Meccanica:** `reveal.ts` mette `motion` su `<html>` e `in` sugli elementi quando entrano nello schermo (IntersectionObserver, una volta sola). Il contenuto è visibile di default: senza JavaScript, in stampa o con movimento ridotto la pagina è ferma e completa. Scroll morbido sulle ancore. Con `prefers-reduced-motion: reduce` animazioni e transizioni sono disattivate.

## Do's and Don'ts

### Do:
- **Do** usare `ok` (#0a7d4f) e `no` (#c62828), con i loro `-wash` e `-line`, solo per commentare una decisione approvata o scartata: gli esiti del passo Verifica.
- **Do** aprire ogni sezione con l'`h2` (Headline, 800, -0.03em) senza nulla sopra.
- **Do** spiegare il metodo a parole, per chi non è tecnico: chi fa cosa, e perché; il nome Spec-Driven Development compare solo dopo la spiegazione. I dettagli tecnici stanno nei tag dello stack dei progetti e delle competenze.
- **Do** usare il viola `accent` (#6035ff) solo per le azioni: pulsante principale, "Contatti", link testuali, voce di menu corrente.
- **Do** tenere Email come pulsante pieno `accent` delle azioni di contatto e WhatsApp e LinkedIn come pulsanti secondari alla pari, senza indirizzo in chiaro né pulsante di copia; ogni invito al contatto porta a `#contatti`.
- **Do** costruire la struttura con filetti (1px `rule`, 2px `ink`) e l'alternanza `paper` / `tint` (Metodo tinta, Servizi carta, Progetti tinta, Percorso carta, Competenze tinta; senza Percorso, Competenze torna carta).
- **Do** usare le variabili di `:root` (`--paper`, `--tint`, `--ink`, `--ink-2`, `--rule`, `--chip`, `--accent`, `--accent-hover`, `--ok*`, `--no*`, `--sans`, `--mono`, `--ease`, `--header-h`) invece di valori scritti a mano.
- **Do** mantenere pulsanti alti almeno 48px, il toggle del menu a 44px, il focus a 3px `ink` e lo stato finale statico con `prefers-reduced-motion`.
- **Do** scrivere in registro impersonale verso il visitatore e in prima persona per Antonio.

### Don't:
- **Don't** usare gradienti, aloni, `box-shadow`, `backdrop-filter` o sezioni scure: il gradiente esiste solo dentro il logo.
- **Don't** usare il ciano del logo fuori dal logo (2,3:1 su bianco), né il viola su titoli, fondi di sezione o decorazioni.
- **Don't** ricolorare, deformare o ingrandire il logo come decorazione di sezione.
- **Don't** usare il verde o il rosso come decorazione, accento di marca o stato generico.
- **Don't** mettere occhielli, kicker o etichette sopra i titoli.
- **Don't** dare a un elemento tinto una barra colorata su un solo lato: il bordo è sempre pieno.
- **Don't** usare JetBrains Mono fuori dai tag dello stack.
- **Don't** mostrare file di regole, estratti di specifiche o gergo da sviluppatore nel racconto del metodo.
- **Don't** mettere la foto in primo piano (apertura, grande formato, sfondo di sezione).
- **Don't** riprodurre il costume da IDE (finestra scura, tre pallini, terminali o chat finte) né il kit landing AI (statistiche, card fluttuanti, pillole).
- **Don't** superare 4px di raggio su controlli e superfici.
