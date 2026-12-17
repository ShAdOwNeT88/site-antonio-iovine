# Antonio Iovine — sito personale

Sito one-page di presentazione: Software Engineer Backend & Mobile con sviluppo assistito da AI governato da specifiche.

Realizzato in **Angular 22** (componenti standalone, signals, zoneless) con **prerendering statico**: la build produce HTML già completo, leggibile da motori di ricerca e anteprime social, pubblicabile su qualunque hosting statico.

## Requisiti

- Node.js 22 o superiore
- npm

## Comandi

```bash
npm install        # installa le dipendenze
npm start          # sviluppo su http://localhost:4200
npm test           # test (Vitest)
npm run build      # build di produzione in dist/sito/browser
```

## Modificare i contenuti

Tutti i testi, i link e i dati stanno in **`src/app/content.ts`**: profilo e contatti, hero, approccio, competenze, metodo, servizi, clienti, progetti e stack. Per aggiornare il sito di norma basta modificare solo quel file.

- **Loghi clienti:** file in `public/clients/` (SVG o PNG trasparente), referenziati dal campo `logo` in `clients`. Senza logo viene mostrato il nome; `showName: true` affianca il nome a un'icona.
- **Partita IVA, WhatsApp, email:** oggetto `profile`.
- **SEO e anteprima social:** `<title>` e meta tag in `src/index.html`.

## Struttura

```
src/
  index.html            meta tag SEO / Open Graph
  styles.scss           design system e stili globali
  app/
    app.ts              composizione della pagina
    content.ts          tutti i contenuti
    sections/           un componente per sezione
public/
  _headers              header HTTP per Cloudflare Pages
  clients/              loghi dei clienti
wrangler.toml           configurazione Cloudflare Pages
```

## Pubblicazione su Cloudflare Pages

**Da Git (consigliato):** Workers & Pages → Create → Pages → Connect to Git, poi:

| Impostazione | Valore |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist/sito/browser` |
| Variabile d'ambiente | `NODE_VERSION` = `22` |

**Da terminale:** `npm run build` e poi `npx wrangler pages deploy`.

## Note

- I loghi dei clienti sono marchi dei rispettivi proprietari, usati a scopo di portfolio.
- Non è configurata una Content Security Policy: va aggiunta in `public/_headers` e testata sul sito pubblicato.
