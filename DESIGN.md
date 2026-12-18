---
name: Antonio Iovine
description: Sito one-page di un Software Engineer Backend & Mobile; AI governata da specifiche.
colors:
  indaco-kotlin: "#6a4cff"
  ciano-runtime: "#18b6ff"
  ink: "#1b1e3c"
  muted: "#5d6385"
  surface: "#ffffff"
  bg-alt: "#f5f6fc"
  line: "#e6e8f2"
  indaco-wash: "rgba(106, 76, 255, 0.1)"
  night: "#14162e"
  night-raised: "#1d2042"
  code-text: "#d7dbff"
  night-muted: "#b3b8dc"
  logo-gray: "#8a8fb0"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.14em"
  numeral:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 1.2
  code:
    fontFamily: "ui-monospace, monospace"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  focus: "6px"
  sm: "8px"
  card: "18px"
  pill: "999px"
spacing:
  chip-gap: "0.5rem"
  actions-gap: "1rem"
  grid-gap: "1.5rem"
  card-padding: "2rem"
  head-gap: "3.5rem"
  section: "6rem"
  container: "1140px"
components:
  button-primary:
    backgroundColor: "{colors.indaco-kotlin}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  button-small:
    backgroundColor: "{colors.indaco-kotlin}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1.2rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.indaco-kotlin}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  tag:
    backgroundColor: "{colors.indaco-wash}"
    textColor: "{colors.indaco-kotlin}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.8rem"
  chip:
    backgroundColor: "{colors.bg-alt}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.75rem"
  chip-large:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.1rem"
  step-number:
    backgroundColor: "{colors.indaco-kotlin}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    size: "42px"
  code-window:
    backgroundColor: "{colors.night}"
    textColor: "{colors.code-text}"
    typography: "{typography.code}"
    rounded: "{rounded.card}"
    padding: "1.3rem 1.5rem"
---

# Design System: Antonio Iovine

## Overview

**Creative North Star: "La specifica luminosa"**

Il sito mostra un metodo tecnico in una pagina chiara e ariosa. Lo sfondo è bianco e su di esso il contenuto è organizzato con ordine: card dai bordi morbidi, griglie regolari, titoli compatti e decisi. Il gradiente da Indaco Kotlin a Ciano Runtime porta l'energia: compare nei punti dove serve agire o ricordare (pulsanti principali, la seconda riga del titolo, numeri e statistiche), mai come decorazione di fondo.

Il codice è presentato come un documento da leggere. La finestra `CLAUDE.md` nell'hero è l'unico oggetto scuro nella parte alta: mostra il metodo prima ancora di spiegarlo. La sezione "Approccio" ripete lo stesso registro notturno su tutta la larghezza. Questo cambio di tono segna il messaggio centrale del sito, e il resto della pagina torna subito alla luce.

Tono: moderno, fiducioso, ordinato. Da evitare: il look da template startup generico, effetti appariscenti, la dark mode estesa a tutta la pagina.

**Key Characteristics:**
- Pagina chiara con alternanza tra bianco e Grigio Carta (`bg-alt`); una sola sezione scura e la finestra di codice in registro notturno.
- Gradiente Indaco Kotlin → Ciano Runtime a 135° come unico accento cromatico.
- Card arrotondate (18px) con bordo sottile e ombra ambientale leggera.
- Pulsanti e chip a pillola.
- Titoli in grassetto pesante con tracking leggermente negativo; etichette maiuscole e spaziate.

## Colors

Una base fredda di blu-indaco desaturati, accesa da un solo gradiente viola-azzurro.

### Primary
- **Indaco Kotlin** (#6a4cff): colore dell'identità. Link, eyebrow e etichette di sezione, tag, punto finale del logo testuale, bordo superiore delle card competenze, inizio del gradiente. È anche il `theme-color` del browser.

### Secondary
- **Ciano Runtime** (#18b6ff): fine del gradiente, anello di focus (`:focus-visible`), eyebrow sulla sezione scura. Non compare mai da solo come riempimento.

### Neutral
- **Inchiostro** (#1b1e3c, `ink`): testo principale e titoli.
- **Grigio Nota** (#5d6385, `muted`): paragrafi, didascalie, testo secondario delle chip e del footer.
- **Carta** (#ffffff, `surface`): sfondo di pagina e delle card.
- **Grigio Carta** (#f5f6fc, `bg-alt`): sezioni alternate (Competenze, Servizi) e riempimento delle chip piccole.
- **Filo** (#e6e8f2, `line`): bordi delle card, contorno del pulsante ghost, linea sotto l'header quando la pagina scorre.
- **Velo Indaco** (rgba(106, 76, 255, 0.1), `indaco-wash`): sfondo dei tag.
- **Notte** (#14162e, `night`): sezione "Approccio" e corpo della finestra di codice.
- **Notte Rialzata** (#1d2042, `night-raised`): barra della finestra di codice.
- **Testo Codice** (#d7dbff, `code-text`) e **Nebbia** (#b3b8dc, `night-muted`): testo del codice e paragrafi sulla Notte.
- **Grigio Logo** (#8a8fb0, `logo-gray`): nomi dei clienti senza logo.

### Named Rules
**La Regola del Gradiente Unico.** Il solo gradiente del sistema è `linear-gradient(135deg, #6a4cff, #18b6ff)` (`--grad`). Si usa su pulsanti principali, numeri dei passi, testo evidenziato, statistiche, numerali dei principi, bordo delle card servizi e banda dei contatti. Non si introducono altri gradienti né altre tinte d'accento.

**La Regola della Notte Unica.** Il registro scuro (Notte) è riservato alla finestra di codice e alla sezione "Approccio". Le altre sezioni restano chiare.

## Typography

**Font:** Inter, con fallback su system-ui, -apple-system, Segoe UI e Roboto. Monospace di sistema (`ui-monospace`) per il codice. Inter non viene caricato dal sito: compare solo se è installato sul dispositivo, altrimenti la pagina usa il font di sistema (Segoe UI su Windows, San Francisco su Apple). È un sans-serif neutro e geometrico che dà alla pagina un tono da prodotto tecnico curato.

### Hierarchy
- **Display** (800, clamp(2rem, 4vw, 3.1rem), 1.2, -0.02em): solo l'`h1` dell'hero. La seconda frase va a capo con il gradiente.
- **Headline** (700, clamp(1.8rem, 3.5vw, 2.6rem), 1.2, -0.02em): titoli di sezione `h2`, centrati sotto l'eyebrow, e il titolo della banda contatti.
- **Title** (700, 1.2rem, 1.2, -0.02em): titoli delle card e dei passi `h3`; 1.25rem nei principi.
- **Lead** (400, 1.15rem, 1.6, max 36rem): paragrafo introduttivo dell'hero.
- **Body** (400, 1rem, 1.6): paragrafi in Grigio Nota.
- **Label** (700, 0.78rem, tracking 0.14em, maiuscolo): eyebrow sopra i titoli e intestazione della fascia clienti (0.75rem). Le aree dello stack usano la stessa logica a 0.85rem con tracking 0.1em.
- **Numeral** (800, 2.2rem, gradiente): numeri 01–03 dei principi. Le statistiche dell'hero usano lo stesso trattamento a 1.5rem.
- **Code** (monospace, 0.82rem, 1.65): contenuto della finestra `CLAUDE.md`.

### Named Rules
**La Regola dell'Etichetta.** Ogni sezione si apre con un'eyebrow maiuscola in Indaco Kotlin (in Ciano Runtime sulla Notte), seguita dall'`h2`. Un solo `h1` in tutta la pagina.

## Layout

- Contenitore centrato `min(1140px, 100% - 2.5rem)`.
- Sezioni con 6rem di padding verticale. La testata di sezione è centrata, larga al massimo 40rem, con 3.5rem di distacco dal contenuto.
- Griglie: card a 3 colonne, passi a 4, statistiche a 4, principi a 3, sempre con gap di 1.5rem (2.5rem nei principi). L'hero è diviso 1.1fr / 1fr con gap di 3.5rem.
- Le righe incomplete di card (ad esempio 5 servizi = 3 + 2) restano centrate grazie a un flex wrap (`cards-flow`).
- Header fisso alto 72px (`--header-h`); `scroll-padding-top` evita che le ancore finiscano sotto l'header.
- Breakpoint: **960px** (hero, card e principi a una colonna; passi e statistiche a due; compare il menu a scomparsa) e **560px** (passi, statistiche e righe dello stack a una colonna).

## Elevation & Depth

Il sistema è **sollevato con ombre ambientali**: superfici bianche che fluttuano appena sopra la pagina grazie a ombre ampie, morbide, tinte di indaco. Nessuna ombra nera o dura.

**Shadow Vocabulary**
- **ambient** (`0 10px 30px rgba(40, 40, 110, .08)`, `--shadow`): card, statistiche, menu mobile aperto.
- **ambient-hover** (`0 14px 34px rgba(40, 40, 110, .12)`): card al passaggio del mouse.
- **glow-primary** (`0 8px 20px rgba(106, 76, 255, .3)`) e il suo hover (`0 12px 26px rgba(106, 76, 255, .4)`): pulsante principale.
- **deep** (`0 30px 60px rgba(27, 30, 60, .3)`): solo la finestra di codice, l'oggetto più alto della pagina.
- **hairline** (`0 1px 0 #e6e8f2`): header dopo lo scroll, insieme a uno sfondo bianco al 92% e a un `backdrop-filter: blur(10px)`.

Due aloni radiali molto tenui (Ciano Runtime al 18% in alto a destra, Indaco Kotlin al 14% a sinistra) danno profondità allo sfondo dell'hero.

## Shapes

Forme morbide e coerenti: angoli ampi (18px) su card, passi, statistiche e finestra di codice; pillola (999px) su pulsanti, tag e chip; cerchio pieno sui numeri dei passi (42px). I bordi sono sempre sottili (1px in Filo). Fanno eccezione i bordi d'accento in alto: 3px in Indaco Kotlin sulle card competenze, 4px con il gradiente sulle card servizi. Il focus usa un raggio di 6px.

## Components

### Buttons
Pillole decise, con il gradiente come segnale d'azione.
- **Primary** (`.btn`): gradiente, testo bianco, peso 600, padding 0.9rem 1.6rem, ombra glow-primary. Hover: sale di 2px e l'ombra si intensifica. Transizione 0.2s.
- **Small** (`.btn-sm`): padding 0.55rem 1.2rem, 0.9rem. È il "Contattami" nell'header.
- **Ghost** (`.btn-ghost`): trasparente, testo Inchiostro, contorno interno di 2px in Filo. Azione secondaria nell'hero.
- **Light / Ghost Light** (`.btn-light`, `.btn-ghost-light`): varianti per la banda gradiente dei contatti. Bianco pieno con testo Indaco Kotlin, oppure trasparente con contorno bianco al 60%.
- Focus: anello di 3px in Ciano Runtime con offset di 3px (globale). Non esistono stati disabled.

### Cards
Superfici bianche ordinate che reggono testo, tag e chip.
- Base (`.card`): Carta, bordo 1px Filo, raggio 18px, padding 2rem, ombra ambient; hover con ombra ambient-hover. Colonna flex: le chip e i link scendono in fondo (`margin-top: auto`).
- **Competenza** (`.card-accent`): bordo superiore di 3px in Indaco Kotlin.
- **Servizio** (`.card-service`): bordo superiore di 4px con il gradiente, tag "per chi" e link testuale "Richiedi informazioni →" in fondo.
- **Progetto**: tag con contesto e anni, titolo, testo, chip delle tecnologie.

### Tags e Chips
- **Tag** (`.tag`): pillola in Velo Indaco, testo Indaco Kotlin 0.75rem peso 700. Contesto o destinatario, sopra il titolo della card.
- **Chip** (`.chips li`): pillola in Grigio Carta, testo Grigio Nota 0.78rem. Tecnologie dei progetti.
- **Chip grande** (`.chips-lg li`): Carta con bordo Filo, testo Inchiostro 0.92rem. Elenco dello stack.

### Navigation
Header fisso, trasparente sopra l'hero. Dopo lo scroll diventa bianco al 92% con sfocatura e filo inferiore (classe `scrolled`, transizione 0.25s). A sinistra il nome in peso 800 con il punto in Indaco Kotlin; a destra i link in Inchiostro peso 500, che al passaggio diventano Indaco Kotlin, e il pulsante small. Sotto i 960px i link si chiudono in un pannello bianco a tendina, aperto da un pulsante con `aria-expanded`.

### Signature Component: Finestra di codice
Il `CLAUDE.md` mostrato come una finestra di editor: barra in Notte Rialzata con i tre pallini (rosso, giallo, verde) e il nome del file in monospace Nebbia; corpo in Notte con testo in Testo Codice, raggio 18px, ombra deep. È la prova visiva del metodo e il solo oggetto scuro nella parte alta della pagina.

### Signature Component: Passi e principi numerati
- **Passi del metodo**: card bianche con un cerchio a gradiente di 42px che contiene il numero.
- **Principi**: sulla Notte, numerali 01–03 a gradiente, separati da un filo bianco al 15%.

### Fascia clienti
Loghi in scala di grigi al 60% di opacità, alti 36px, centrati. Al passaggio tornano a colori pieni. I clienti senza logo compaiono come testo in Grigio Logo peso 700.

## Do's and Don'ts

### Do:
- **Do** usare il gradiente `linear-gradient(135deg, #6a4cff, #18b6ff)` solo dove serve agire o ricordare: pulsanti principali, numeri, l'evidenza dell'`h1`, la banda contatti.
- **Do** aprire ogni sezione con un'eyebrow maiuscola (0.78rem, tracking 0.14em, Indaco Kotlin) e un `h2` centrato.
- **Do** costruire le nuove superfici come card bianche con bordo 1px #e6e8f2, raggio 18px, padding 2rem e ombra `0 10px 30px rgba(40, 40, 110, .08)`.
- **Do** usare le variabili di `:root` (`--c1`, `--c2`, `--grad`, `--ink`, `--muted`, `--bg-alt`, `--line`, `--radius`, `--shadow`) invece di valori scritti a mano.
- **Do** mantenere il focus visibile con l'anello di 3px in Ciano Runtime e disattivare le transizioni con `prefers-reduced-motion`.
- **Do** alternare sezioni bianche e Grigio Carta per scandire il ritmo della pagina.

### Don't:
- **Don't** introdurre nuove tinte d'accento o nuovi gradienti oltre a Indaco Kotlin e Ciano Runtime.
- **Don't** estendere il registro Notte oltre la finestra di codice e la sezione "Approccio": niente dark mode diffusa.
- **Don't** usare ombre nere o dure: le ombre sono sempre ampie e tinte di indaco.
- **Don't** aggiungere effetti appariscenti (parallasse, animazioni d'ingresso vistose, glassmorphism diffuso) che spingano verso il look da template startup.
- **Don't** usare angoli vivi su card o pulsanti, né raggi diversi da 18px (superfici) e pillola (controlli).
