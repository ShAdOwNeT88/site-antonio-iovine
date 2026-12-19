# Registro delle decisioni

Le date delle decisioni preesistenti corrispondono ai commit che le documentano. Per sostituire
una scelta, aggiungere una voce datata e collegarla a quella superata. Conservare il contesto
e le motivazioni originali.

## DEC-01 · Generare i dati per la ricerca dai contenuti del sito

**2026-12-17 · Accettata**

Il profilo viene letto anche dai motori di ricerca e dagli assistenti AI. Ricopiare a mano
le stesse informazioni in più formati può far divergere le versioni pubblicate.

Il sito ricava da `content.ts` sia il JSON-LD `Person`, inserito durante il prerendering,
sia il riepilogo Markdown `llms.txt`, generato al termine della build. Il postbuild elimina
anche `index.csr.html` per evitare una seconda copia della home.

Quando cambia la struttura dei contenuti, occorre verificare che entrambi i formati la
rappresentino correttamente. Per rigenerare il riepilogo serve la build completa con postbuild.

Fonti [contesto d'uso](../PRODUCT.md#operating-context), commit `8f7e423` e
[script di postbuild](../scripts/postbuild.ts).

## DEC-02 · Pubblicare file statici con Cloudflare Workers

**2026-12-17 · Accettata**

La pubblicazione esegue `npx wrangler deploy`. La configurazione precedente indicava la
directory di output tramite un'opzione di Pages che quel comando ignorava, causando un
errore per il punto di ingresso mancante.

Il Worker serve `dist/sito/browser/` tramite la sezione `[assets]` di `wrangler.toml`.
L'opzione `404-page` consente di restituire la pagina di errore con stato HTTP 404 agli
indirizzi inesistenti. La pubblicazione richiede la build statica e il nome del Worker deve
coincidere con quello configurato su Cloudflare.

Fonti commit `d51606f`, [configurazione del Worker](../wrangler.toml) e
[procedura di pubblicazione](../README.md#pubblicazione-su-cloudflare-workers).

## DEC-03 · Rendere esplicite le responsabilità in ogni passo del metodo

**2026-12-18 · Superata da [DEC-05](#dec-05--mostrare-il-metodo-come-la-revisione-di-una-modifica)**

Chi valuta un collaboratore deve capire quali decisioni restano ad Antonio anche senza
conoscenze tecniche. Gli estratti delle specifiche richiedevano familiarità con il codice.

La sezione Metodo spiega analisi, specifica, sviluppo e verifica. Ogni passo identifica chi
se ne occupa e cosa consegna. Lo sviluppo affidato all'AI è presentato come una proposta
che richiede la verifica di Antonio.

Le etichette dei responsabili e gli esiti della verifica sono leggibili anche senza
distinguere i colori. Se cambia la sequenza, l'elenco delle consegne deve seguirne l'ordine.

Fonti [Metodo](../DESIGN.md#metodo), [principi di prodotto](../PRODUCT.md#product-principles)
e commit `33feb35`.

## DEC-04 · Dare a ogni sezione una composizione propria

**2026-12-19 · Accettata**

Le sezioni usavano lo stesso registro a due colonne e alternavano solo fondo bianco e grigio:
la pagina risultava monotona e si leggeva come un muro di testo.

Ogni sezione ha ora una composizione sua: fascia scura per il Metodo, bento con illustrazioni
animate per i Servizi, una scheda con schede di scelta per i Progetti, linea del tempo per il
Percorso, fascia scura per i Contatti. Le illustrazioni usano solo i colori della palette; i colori
dei clienti compaiono solo dentro la scheda dei Progetti.

Le illustrazioni sono decorative e devono avere uno stato fermo completo per il movimento ridotto.
Se cambia una sezione, la sua composizione va descritta in [DESIGN.md](../DESIGN.md#layout).

Fonti [PR #10](https://github.com/ShAdOwNeT88/site-antonio-iovine/pull/10), commit `3fce713` e
[panoramica del design](../DESIGN.md#overview).

## DEC-05 · Mostrare il metodo come la revisione di una modifica

**2026-12-19 · Accettata** · Sostituisce [DEC-03](#dec-03--rendere-esplicite-le-responsabilità-in-ogni-passo-del-metodo)

I quattro passi con le consegne e i principi spiegavano le responsabilità, ma con molto testo e
senza far vedere la verifica.

Il Metodo mostra un esempio di revisione nello stile di una pull request: Antonio scrive la
specifica, l'AI propone le righe, Antonio ne approva una e ne scarta un'altra con un commento,
l'AI toglie la riga scartata e Antonio approva. Resta lo scopo di DEC-03: si vede chi decide.

L'esempio è illustrativo e il testo va confermato con Antonio (v.
[questioni aperte](REQUIREMENTS.md#questioni-aperte)). Gli esiti restano leggibili senza i colori.

Fonti [PR #10](https://github.com/ShAdOwNeT88/site-antonio-iovine/pull/10), commit `3fce713` e
[Metodo](../DESIGN.md#metodo).

## DEC-06 · Presentare i progetti in una scheda con lo stack in orbita

**2026-12-19 · Accettata**

La sezione Progetti non era in linea con il bento dei Servizi. Sono state provate sul sito tre
composizioni (fisarmonica, schede di scelta, bento) e tre illustrazioni (orbita, foglio della
specifica, mosaico dell'icona).

Scelte le schede di scelta e l'orbita: un progetto alla volta in grande, con l'icona dell'app al
centro e le tecnologie dello stack che le girano attorno. I progetti precedenti, prima elencati in
breve, sono tolti dalla pagina e da `content.ts`, quindi anche da `llms.txt`.

Per aggiungere un progetto servono icona, colore e stack con le icone delle tecnologie, perché
l'illustrazione si ricava da questi dati.

Fonti richiesta di Matteo Nista nella sessione di lavoro del 2026-12-19, commit `552824b` e
[Progetti](../DESIGN.md#progetti).

## DEC-07 · Provare le palette sul sito con una barra temporanea

**2026-12-19 · Superata da [DEC-09](#dec-09--adottare-carta-e-nero-e-tenere-la-barra-delle-palette-in-sviluppo)**

La palette va scelta guardando il sito vero, non campioni isolati.

Una barra in basso, attiva solo in locale o con `?colori`, applica cinque palette tramite blocchi
`html[data-colore]`. Logo e illustrazioni seguono le variabili della palette.

Scelta la palette, i suoi valori vanno in `:root` e si tolgono barra, blocchi e script in
`index.html`; vanno rigenerate anche 404, favicon e immagine social se il colore cambia.

Fonti [PR #10](https://github.com/ShAdOwNeT88/site-antonio-iovine/pull/10), commit `3fce713` e
[prova delle palette](../DESIGN.md#logo).

## DEC-08 · Mostrare i clienti come riquadri con il solo logo

**2026-12-19 · Accettata**

La fascia dei clienti sotto l'hero aveva l'etichetta "Hanno lavorato con me" e loghi di altezze
diverse, con il nome scritto accanto alle icone di Stadeo e Uniwhere.

Scelta una fila di riquadri sul modello della fila dei marchi del sito di Benedetto Auto: un
riquadro per cliente con il solo logo, filetti sottili tra i riquadri, logo in grigio che prende
i suoi colori in hover. L'etichetta resta solo per i lettori di schermo e i nomi solo nel testo
alternativo. Per dare ai loghi un peso simile ogni cliente in `content.ts` porta il rapporto
larghezza / altezza del proprio logo (`aspect`).

Conseguenza: Stadeo e Uniwhere si riconoscono solo dall'icona.

Fonti richiesta di Matteo Nista nella sessione di lavoro del 2026-12-19 e
[Fascia clienti](../DESIGN.md#fascia-clienti).

## DEC-09 · Adottare Carta e nero e tenere la barra delle palette in sviluppo

**2026-12-19 · Accettata** · Sostituisce [DEC-07](#dec-07--provare-le-palette-sul-sito-con-una-barra-temporanea)

Provate le cinque palette sul sito, Antonio ha scelto Carta e nero: carta bianca, inchiostro
quasi nero, nessun colore proprio. Il colore sulla pagina viene dai progetti, dalle
illustrazioni dei Servizi e dagli esiti della revisione.

I valori di Carta e nero sono passati in `:root`; logo, favicon, icona Apple, immagine social e
pagina 404 sono stati ridisegnati in bianco e nero, con la diagonale del logo grigia. Il blu
originale resta come palette alternativa. La barra non si toglie: resta come strumento di
sviluppo, visibile solo in locale o con `?colori`, per provare varianti sul sito vero.

Le azioni hanno lo stesso nero del testo, quindi si riconoscono dalla forma (pulsante pieno,
contorno, sottolineatura): link e voce corrente devono restare sottolineati. Se la palette
cambia di nuovo, vanno aggiornati insieme `:root`, i file in `public/` e `DESIGN.md`.

Fonti scelta di Antonio Iovine riferita da Matteo Nista il 2026-12-19 e
[Colori](../DESIGN.md#colors).

## DEC-10 · Aprire con il ritratto di Antonio

**2026-12-19 · Variante in prova** · Riprende [DEC-09](#dec-09--adottare-carta-e-nero-e-tenere-la-barra-delle-palette-in-sviluppo)

Il nome di Antonio apre la pagina in Schibsted Grotesk, lo stesso carattere delle altre
sezioni. Il ritratto frontale in bianco e nero è una rielaborazione dell'avatar originale
e compare anche nel Metodo. Il ruolo e il messaggio sull'AI introducono i collegamenti
ai progetti e al metodo.

La barra di prova consente di confrontare questa versione con due composizioni in cui
il ritratto si sovrappone al margine inferiore del nome. In locale si apre Di spalle.
La versione Frontale mantiene la foto attuale. Finché dura il confronto, il prerender
mantiene la versione Base e gli avatar del Metodo mantengono il volto di Antonio.

Si vedano [Hero](../DESIGN.md#hero), [prompt del ritratto](assets/antonio-hero.webp.json)
e [prompt delle varianti](assets/antonio-varianti.json).
