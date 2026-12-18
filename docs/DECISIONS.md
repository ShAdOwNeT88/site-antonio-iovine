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

**2026-12-18 · Accettata**

Chi valuta un collaboratore deve capire quali decisioni restano ad Antonio anche senza
conoscenze tecniche. Gli estratti delle specifiche richiedevano familiarità con il codice.

La sezione Metodo spiega analisi, specifica, sviluppo e verifica. Ogni passo identifica chi
se ne occupa e cosa consegna. Lo sviluppo affidato all'AI è presentato come una proposta
che richiede la verifica di Antonio.

Le etichette dei responsabili e gli esiti della verifica sono leggibili anche senza
distinguere i colori. Se cambia la sequenza, l'elenco delle consegne deve seguirne l'ordine.

Fonti [Metodo](../DESIGN.md#metodo), [principi di prodotto](../PRODUCT.md#product-principles)
e commit `33feb35`.
