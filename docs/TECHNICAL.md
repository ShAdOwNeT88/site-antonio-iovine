# Implementazione del sito

L'applicazione Angular 22 produce una pagina HTML statica. Il browser riceve i contenuti già
renderizzati e Angular attiva le interazioni tramite idratazione. Cloudflare Workers serve i
file della build. Non occorre un processo Node in produzione.

## Dai contenuti alla pagina

1. [content.ts](../src/app/content.ts) definisce profilo, testi, clienti, servizi, progetti,
   esperienze e tecnologie. Da questi dati derivano anche `whatsappUrl`, `stack` e
   `personSchema`. [dati-da-compilare.json](../dati-da-compilare.json) serve alla raccolta
   dei dati e resta fuori dalla build.
2. [App](../src/app/app.ts) compone i [componenti standalone](../src/app/sections/) con template
   inline e strategia `OnPush`. I componenti leggono i dati direttamente dal modulo dei contenuti.
   Gli stili e le variabili CSS sono in [styles.scss](../src/styles.scss). Immagini, icone e font
   locali provengono da [public/](../public/). Il logo di header e footer è scritto nella pagina
   dal componente [Logo](../src/app/logo.ts), con i colori presi dalle variabili `--logo-*`;
   `public/logo.svg` resta il file per la 404 e le icone.
3. La [configurazione di build](../angular.json) usa `outputMode: "static"`.
   [main.server.ts](../src/main.server.ts) carica la [configurazione server](../src/app/app.config.server.ts)
   che applica [RenderMode.Prerender](../src/app/app.routes.server.ts). Durante il rendering,
   [addStructuredData](../src/app/structured-data.ts) aggiunge il JSON-LD `Person` alla pagina.
   Il controllo sull'identificativo `ld-person` evita duplicati.
4. Dopo `ng build`, lo [script postbuild](../scripts/postbuild.ts) rimuove `index.csr.html`
   e scrive `llms.txt` con il [generatore Markdown](../src/app/llms-txt.ts). Per ottenere
   entrambi i passaggi usare `npm run build`.
5. Nel browser [main.ts](../src/main.ts) avvia l'app con
   [provideClientHydration](../src/app/app.config.ts). Il menu e le animazioni inizializzano
   gli osservatori dopo il rendering.

## Sezioni e interazioni

| Componente | Dati e comportamento |
|---|---|
| [Header](../src/app/sections/header.ts) | Il logo riporta a `#top`. I signal gestiscono menu, scorrimento e sezione attiva. Fino a 960px il menu si apre a pulsante. |
| [Hero](../src/app/sections/hero.ts) | L'unico `h1` mostra `profile.name`. Il ruolo e il messaggio sull’AI affiancano il ritratto e introducono i link a `#progetti` e `#metodo`. La foto `hero.photo` è condivisa con l’avatar del Metodo. |
| [Contatti](../src/app/sections/contact.ts) | [ContactActions](../src/app/sections/contact-actions.ts) mostra i link email, WhatsApp e LinkedIn dopo i clienti e nella sezione finale. Il sito non raccoglie i messaggi. |
| [Metodo](../src/app/sections/method.ts) | `method.review` alimenta l'esempio di revisione: specifica, righe della modifica (`ctx`, `del`, `add`) con i commenti e il loro esito, correzione e approvazione. `method.names` e `method.verdicts` danno i nomi di chi agisce e degli esiti. |
| [Servizi](../src/app/sections/services.ts) | Ogni voce di `services` ha destinatario, titolo, descrizione e `art`, che sceglie l'illustrazione in HTML e CSS (`stack`, `migrate`, `launch`, `docs`, `team`) con le sue scritte di esempio. I simboli a tratto vengono da [Glyph](../src/app/sections/glyph.ts). `servicesBand` e `servicesCta` compongono la fascia finale con l'unico link a `#contatti`. |
| [Progetti](../src/app/sections/projects.ts) | Mostra tutti i `projects` come schede ARIA: il signal `active` indica il progetto scelto, frecce, Inizio e Fine spostano scelta e focus. L'illustrazione (`aria-hidden`) mette l'icona del progetto al centro di due anelli con le tecnologie di `stack` che hanno un'icona, metà per anello. `color` del progetto dà le tinte dell'illustrazione e delle schede. I campi facoltativi sono condizionali. |
| [Percorso](../src/app/sections/career.ts) | `career.items.length` governa sezione e voce di menu. Ogni esperienza può avere un singolo `role` oppure un elenco `roles[]` con i periodi dei singoli incarichi. |
| [Competenze](../src/app/sections/competences.ts) | Il grafico usa `stackTimeline`. Senza anno di fine la tecnologia è in uso e la barra arriva all'anno corrente calcolato al rendering. |

Le icone delle tecnologie (stack dei progetti, competenze, grafico) sono file in `public/tech/`
abbinati al nome in `techIcons` di `content.ts` e disegnati come maschere CSS nel colore del testo.

[reveal.ts](../src/app/reveal.ts) mantiene visibili i contenuti di base. Attiva le animazioni
all'ingresso nell'area visibile solo se esiste `IntersectionObserver` e il browser indica
`prefers-reduced-motion: no-preference`: aggiunge `motion` a `<html>` e `in` alla revisione del
Metodo, al bento dei Servizi, alla sezione Progetti, al percorso e al grafico. Le illustrazioni di
Servizi e Progetti girano in ciclo solo dopo `in`; nei Progetti si muove solo quella del progetto
scelto. Senza animazioni ogni illustrazione mostra la sua scena finale, ferma.

## Palette e barra di prova

Le variabili di `:root` in `styles.scss` sono la palette del sito, Carta e nero. Gli stessi valori
sono scritti a mano in [404.html](../public/404.html), nel [logo](../public/logo.svg) e nel
[favicon](../public/favicon.svg); `favicon.ico`, `apple-touch-icon.png` e `og-image.png` sono
immagini ricavate da questi file e vanno rigenerate se cambiano.

[palette.ts](../src/app/palette.ts) elenca le cinque palette (la prima, `neutro`, è quella del
sito) e decide quando la prova è attiva: in locale o con `?colori` nell'indirizzo. La [barra](../src/app/sections/palette-bar.ts) compare
dopo il primo rendering nel browser. La scelta della palette imposta
`data-colore` su `<html>` e resta in `localStorage` (`ai-colore`). Uno script in
[index.html](../src/index.html) la riapplica prima che la pagina compaia. I valori sono i blocchi
`html[data-colore]` di `styles.scss`, che sovrascrivono le variabili di `:root`; `neutro` non ha
un blocco perché coincide con `:root`.

La stessa barra aggiorna il segnale `heroVariant` di `App` e il parametro `hero` nell'URL
con `base`, `spalle` o `frontale`. La prova si apre su `spalle` in assenza di una scelta valida.
Il prerender e la navigazione pubblica ordinaria usano `base`. Solo `frontale` usa il canale
alfa di `antonio-maschera.webp` come maschera CSS sulla foto di base.

## Sviluppo e pubblicazione

Il [lockfile](../package-lock.json) riporta per Angular CLI 22.3.2 il vincolo Node
`^22.22.3 || ^24.15.0 || >=26.0.0`. La soglia 22.18 indicata nel [README](../README.md#requisiti)
per lo script TypeScript non copre tutte le dipendenze. Per la linea Node 24 usare almeno 24.15.0.
Gli script sono definiti in [package.json](../package.json).

| Comando | Risultato |
|---|---|
| `npm install` | Installa le dipendenze. |
| `npm start` | Avvia lo sviluppo su `http://localhost:4200`. |
| `npm test -- --watch=false` | Esegue la suite Vitest una volta. |
| `npm run build` | Genera i file da pubblicare in `dist/sito/browser/`, incluso il postbuild. |
| `npx wrangler deploy` | Pubblica la build sul Worker configurato. |

[wrangler.toml](../wrangler.toml) configura il Worker `antonio-iovine` e la gestione
`404-page` tramite [404.html](../public/404.html). [Gli header](../public/_headers) definiscono
le direttive HTTP e la cache di script, stili e font. Il [README](../README.md#pubblicazione-su-cloudflare-workers)
descrive anche la pubblicazione da Git. La configurazione locale da sola non attesta lo stato
della distribuzione pubblica.

## Verifiche

- [app.spec.ts](../src/app/app.spec.ts) copre titolo, foto, contatti, ancore, la revisione del
  Metodo, percorso e grafico, le schede e l'orbita dei Progetti, i clienti, la presenza di
  un'icona per ogni tecnologia, i dati strutturati e parti di `llms.txt`.
- Verificare che la build termini senza avvisi di budget. Controllare in `dist/sito/browser/`
  l'HTML completo, un solo JSON-LD `Person`, il riepilogo testuale e l'assenza di `index.csr.html`.
- Provare su desktop e mobile le ancore, il focus all'apertura e alla chiusura del menu con
  Esc, le schede dei Progetti da tastiera, i collegamenti di contatto e la preferenza di
  movimento ridotto.

## Limiti verificati

- Per le esperienze con più ruoli, [il generatore di llms.txt](../src/app/llms-txt.ts) legge
  solo `role`. Nella voce Develhope scrive `undefined` e omette i ruoli di `roles[]`.
  La sezione HTML gestisce entrambi i formati. Il test sul riepilogo non copre questo caso.
- I metadati social in [index.html](../src/index.html) sono scritti a mano. `og:image` usa il
  percorso relativo `/og-image.png`. Mancano canonical, `og:url`, sitemap e `url` nel JSON-LD
  in attesa del [dominio definitivo](REQUIREMENTS.md#questioni-aperte).
- Alcune etichette di navigazione e azioni sono nei template. Per modificare i testi controllare
  anche [Header](../src/app/sections/header.ts) e [ContactActions](../src/app/sections/contact-actions.ts).
- Il file [`_headers`](../public/_headers) non contiene una Content Security Policy.
  La relativa verifica sul sito pubblicato è indicata nelle [note del progetto](../README.md#note).
