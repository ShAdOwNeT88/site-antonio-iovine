# Antonio Iovine — sito personale

Sito one-page di presentazione: Software Engineer Backend & Mobile con sviluppo assistito da AI governato da specifiche.

Realizzato in **Angular 22** (componenti standalone, signals, zoneless) con **prerendering statico**: la build produce HTML già completo, leggibile da motori di ricerca e anteprime social, pubblicabile su qualunque hosting statico.

## Requisiti

- Node.js 22.18 o superiore (lo script `scripts/postbuild.ts` viene eseguito da Node senza compilazione)
- npm

## Comandi

```bash
npm install        # installa le dipendenze
npm start          # sviluppo su http://localhost:4200
npm test           # test (Vitest)
npm run build      # build di produzione in dist/sito/browser
```

In locale la barra in basso permette di confrontare le hero **Base**, **Di spalle** e **Frontale** insieme alle cinque palette. Per riaprire una variante si può usare `?hero=base`, `?hero=spalle` o `?hero=frontale`. La freccia riduce la barra.

## Modificare i contenuti

Tutti i testi, i link e i dati stanno in **`src/app/content.ts`**: profilo e contatti, hero (nome, ruolo, ritratto, azioni e presentazione), metodo (l'esempio di revisione), servizi, progetti, percorso, competenze con stack e clienti. Per aggiornare il sito di norma basta modificare solo quel file.

- **Loghi clienti:** file in `public/clients/` (SVG o PNG trasparente), referenziati dal campo `logo` in `clients`, con `aspect` (larghezza / altezza del logo) per dargli lo stesso peso degli altri. Ogni cliente è un riquadro con il solo logo; senza logo nel riquadro viene mostrato il nome.
- **Partita IVA, WhatsApp, email:** oggetto `profile`.
- **Progetti:** campi `role`, `results` e `url` facoltativi, mostrati solo se compilati. Tutti i progetti sono mostrati, uno alla volta con le schede; l'illustrazione si ricava da icona, colore e stack. I dati da raccogliere stanno in `dati-da-compilare.json`, poi vanno riportati in `content.ts`.
- **Percorso:** `career.items` (azienda, ruolo, anni, luogo e una riga facoltativi), dal più recente; dati da LinkedIn. Con l'elenco vuoto la sezione e la voce di menu non compaiono.
- **Foto** — Il campo `hero.photo` indica [il ritratto in bianco e nero](public/antonio-hero.webp) (1122×1402) usato anche per l’avatar del Metodo. Deriva da `public/antonio.webp` (320×320) tramite [ImageGen](docs/assets/antonio-hero.webp.json).
  Se si cambia la foto, aggiornare anche [la posa di spalle](public/antonio-spalle.webp) e la maschera `public/antonio-maschera.webp` usate nelle [due prove](docs/assets/antonio-varianti.json).
- **Stack nel tempo:** `stackTimeline.items` (tecnologia, anno di inizio, anno di fine se non è più in uso, dove); il grafico arriva fino all'anno della build.
- **Registro:** forma impersonale verso il visitatore (né "tu" né "Lei").
- **Logo e icone:** il logo è `public/logo.svg`; da lui derivano `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` e l'immagine social `og-image.png` (1200×630). Se il logo cambia vanno rigenerati anche questi file. La palette del sito è Carta e nero (vedi `DESIGN.md`); in locale la barra delle alternative appare allo scorrimento. Con `?colori` è visibile anche in cima alla pagina.
- **SEO e anteprima social:** `<title>` e meta tag in `src/index.html` (`og:image` è ancora relativo: va reso assoluto quando il dominio è definitivo); dati strutturati (JSON-LD `Person`) in `personSchema` dentro `content.ts`; `robots.txt` e pagina `404.html` in `public/`; `llms.txt` generato a ogni build da `content.ts` (`src/app/llms-txt.ts`).

## Design

Le decisioni di design sono scritte in due file nella root, che fanno da riferimento per chi modifica il sito (persone e agenti AI):

- **`PRODUCT.md`**: a chi si rivolge il sito, cosa deve ottenere, posizionamento, vincoli e materiali reali disponibili (cosa non va inventato).
- **`DESIGN.md`**: il design system attuale, ricavato da `src/styles.scss`: colori con i loro nomi, tipografia, layout, ombre, forme, componenti e regole (Do's and Don'ts). I token estesi (scale tonali, ombre, transizioni, breakpoint, esempi di componenti) stanno in `.impeccable/design.json`.

Il lavoro di design si fa con la skill **impeccable** per Claude Code, inclusa nel repository in `.claude/skills/impeccable/` (con gli agenti di supporto in `.claude/agents/`). Si richiama con `/impeccable <comando>`; senza argomenti propone i passi più utili. I comandi principali:

| Comando | A cosa serve |
|---|---|
| `/impeccable critique` | valutazione della pagina con punteggio e priorità |
| `/impeccable audit` | accessibilità, prestazioni e responsive |
| `/impeccable polish` | rifinitura finale prima della pubblicazione |
| `/impeccable typeset`, `layout`, `colorize`, `animate` | interventi mirati su tipografia, spaziature, colore, movimento |
| `/impeccable live` | iterazione visuale nel browser con `npm start` attivo |
| `/impeccable init` / `document` | aggiornare `PRODUCT.md` / `DESIGN.md` |

Quando lo stile cambia, `DESIGN.md` va aggiornato insieme al codice (`/impeccable document`). `.impeccable/config.local.json` resta locale e non va committato.

## Struttura

```
PRODUCT.md              pubblico, obiettivi, posizionamento e materiali disponibili
dati-da-compilare.json  dati reali dei progetti da fornire (non collegato alla build)
DESIGN.md               design system: colori, tipografia, layout, componenti, regole
.impeccable/            configurazione della skill impeccable e token estesi (design.json)
.claude/
  skills/impeccable/    skill di design per Claude Code
  agents/               agenti di supporto della skill
src/
  index.html            meta tag SEO / Open Graph
  styles.scss           design system e stili globali
  app/
    app.ts              composizione della pagina
    content.ts          tutti i contenuti
    sections/           un componente per sezione
scripts/
  postbuild.ts          dopo la build: genera llms.txt, rimuove index.csr.html
public/
  _headers              header HTTP per Cloudflare
  fonts/                Schibsted Grotesk e JetBrains Mono (woff2, licenza OFL)
  clients/              loghi dei clienti
  logo.svg              logo del sito (header, footer, 404)
  favicon.svg, favicon.ico, apple-touch-icon.png   icone generate dal logo
  og-image.png          immagine per l'anteprima dei link (1200×630)
wrangler.toml           configurazione Cloudflare Workers
```

## Pubblicazione su Cloudflare Workers

Il sito è pubblicato come Worker con soli file statici (static assets), configurato in `wrangler.toml`. Gli header di `public/_headers` valgono anche qui, e per gli indirizzi inesistenti viene servita `404.html` con status 404.

**Da Git (consigliato):** Workers & Pages → Create → Worker → Import a repository, poi:

| Impostazione | Valore |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Variabile d'ambiente (build) | `NODE_VERSION` = `24` |

Il nome del Worker nella dashboard deve coincidere con `name` in `wrangler.toml`.

**Da terminale:** `npm run build` e poi `npx wrangler deploy`.

## Note

- I loghi dei clienti sono marchi dei rispettivi proprietari, usati a scopo di portfolio.
- Non è configurata una Content Security Policy: va aggiunta in `public/_headers` e testata sul sito pubblicato.
