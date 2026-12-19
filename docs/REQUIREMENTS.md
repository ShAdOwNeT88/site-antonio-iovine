# Requisiti del sito personale

Il sito aiuta committenti diretti e team software a valutare l'esperienza di Antonio Iovine nello
sviluppo backend e mobile. La priorità è rendere credibili e comprensibili competenze e metodo.
Chi desidera approfondire deve poter scegliere facilmente come contattarlo.

Il perimetro comprende la pagina pubblica, i contenuti per la ricerca e la condivisione e la
pagina di errore. L'invio dei messaggi avviene nei canali esterni scelti dal visitatore.
Per pubblico e priorità si veda [PRODUCT.md](../PRODUCT.md#product-purpose).

## Comportamento e criteri di accettazione

### REQ-01 · Presentazione

- Il titolo presenta Antonio Iovine. Il ritratto in bianco e nero è accompagnato dal ruolo
  e dal messaggio sul valore dell'esperienza nell'uso dell'AI. Due collegamenti portano
  a Progetti e Metodo. La descrizione dell'attività e i canali di contatto seguono i loghi.
- I clienti compaiono in una fila di riquadri con il solo logo, senza etichetta né nomi scritti.
  Il nome di ciascun cliente è nel testo alternativo del logo, ed è scritto nel riquadro se il
  logo manca. I lettori di schermo annunciano l'elenco come "Hanno lavorato con me".
  Il ritratto è decorativo perché il titolo identifica già Antonio.

Fonti [Posizionamento](../PRODUCT.md#positioning), [Hero](../DESIGN.md#hero) e
[Fascia clienti](../DESIGN.md#fascia-clienti).

### REQ-02 · Navigazione nella pagina

- Dopo la presentazione si incontrano, nell'ordine, Metodo, Servizi, Progetti, Percorso,
  Competenze e Contatti. Il piè di pagina segue il contenuto principale.
- Le voci puntano a `#top`, `#metodo`, `#servizi`, `#progetti`, `#percorso`, `#competenze` e
  `#contatti`. Se mancano le esperienze professionali, sia Percorso sia la sua voce sono assenti.
- La navigazione indica la sezione corrente. Nel menu a scomparsa il focus passa al primo link
  all'apertura. Esc chiude il menu e riporta il focus sul pulsante. Anche la scelta di una voce,
  un clic esterno o lo scorrimento chiudono il menu.

Fonti [Vincoli del sito](../PRODUCT.md#capabilities-and-constraints),
[Navigazione](../DESIGN.md#navigation) e [Percorso](../DESIGN.md#percorso).

### REQ-03 · Metodo e servizi

- Il Metodo mostra con un esempio di revisione di una modifica chi fa cosa: Antonio scrive la
  specifica, l'AI propone le modifiche, Antonio approva o scarta le singole righe con un commento,
  l'AI toglie la riga scartata e Antonio approva la modifica. Gli esiti "Approvato" e "Scartato"
  sono scritti e marcati da un segno, quindi si leggono anche senza distinguere i colori.
- Gli avatar di Antonio hanno un bordo circolare continuo anche nei commenti. Il bordo
  dell'agente AI è tratteggiato.
- Per ciascun servizio sono riconoscibili il destinatario, il titolo e il lavoro offerto.
  L'illustrazione animata di ogni servizio è decorativa e non porta informazioni necessarie.
- La sezione Servizi si chiude con un unico invito al contatto, che porta alla sezione Contatti.

Fonti [Principi di prodotto](../PRODUCT.md#product-principles), [Metodo](../DESIGN.md#metodo)
e [Servizi](../DESIGN.md#servizi).

### REQ-04 · Progetti, percorso e competenze

- I quattro progetti di `content.ts` si consultano uno alla volta. Le schede sotto il progetto
  scelto permettono di passare agli altri con il clic o da tastiera (frecce, Inizio e Fine), e
  una sola scheda risulta selezionata. Per il progetto scelto sono visibili nome, anni, ambito,
  descrizione, ruolo, stack e temi. Se mancano ruolo, risultati o URL, il relativo campo o
  collegamento viene omesso.
- L'illustrazione del progetto (l'icona dell'app con le tecnologie dello stack attorno) è
  decorativa: i lettori di schermo trovano le stesse informazioni nei dettagli.
- Il percorso distingue esperienze in corso e concluse e consente più ruoli presso una stessa
  azienda. Le competenze sono raggruppate per area. Il grafico distingue tecnologie ancora
  utilizzate ed esperienze passate.

Fonti [Gestione dei contenuti](../README.md#modificare-i-contenuti),
[Progetti](../DESIGN.md#progetti), [Percorso](../DESIGN.md#percorso) e
[Competenze](../DESIGN.md#competenze).

### REQ-05 · Contatti

- In apertura e nella sezione finale sono disponibili, nello stesso ordine, Email, WhatsApp
  e LinkedIn. Le azioni indirizzano rispettivamente alla composizione di un'email, alla
  conversazione WhatsApp e al profilo professionale.
- I collegamenti web esterni aprono una nuova scheda con `rel="noopener"`.

Fonti [Contatti](../DESIGN.md#contatti) e [Vincoli del sito](../PRODUCT.md#capabilities-and-constraints).

### REQ-06 · Ricerca, anteprime e indirizzi inesistenti

- L'HTML statico contiene il profilo e i contenuti della pagina già alla prima risposta. I dati
  strutturati `Person` e il riepilogo `/llms.txt` devono essere coerenti con il profilo pubblico.
- Titolo, descrizione e immagine identificano il sito nelle anteprime di condivisione.
- Un indirizzo inesistente restituisce la pagina dedicata con stato HTTP 404.

Fonti [Contesto d'uso](../PRODUCT.md#operating-context) e
[Pubblicazione](../README.md#pubblicazione-su-cloudflare-workers). Per i limiti riscontrati
si veda la [documentazione tecnica](TECHNICAL.md#limiti-verificati).

### REQ-09 · Palette del sito e prova delle alternative

- Il sito pubblicato usa la palette Carta e nero: carta bianca, inchiostro quasi nero, azioni
  nere riconoscibili dalla forma. Logo, pagina 404, icone e immagine social sono in bianco e nero.
- La barra di prova è visibile fin dall'apertura in locale o con `?colori`. Si può ridurre
  e permette di confrontare cinque palette e tre hero. Di spalle e Frontale sovrappongono
  il ritratto al nome anche su telefono. La barra è assente dal prerender e dalla stampa.
- La palette provata resta salvata nel browser e viene applicata prima che la pagina compaia.
  Fuori dalla prova la scelta salvata non ha effetto.

Fonti [Colori](../DESIGN.md#colors) e [Logo e barra delle palette](../DESIGN.md#logo).

## Qualità e vincoli

### REQ-07 · Accessibilità

Verificare su desktop e mobile la struttura semantica, un solo `h1`, sezioni associate al titolo
con `aria-labelledby`, alternative testuali appropriate e focus visibile da tastiera. Le schede dei
Progetti seguono il modello ARIA delle schede (`tablist`, `tab`, `tabpanel`). Con
`prefers-reduced-motion: reduce` i contenuti devono restare leggibili senza animazioni e le
illustrazioni mostrano una scena ferma.

Fonti [Accessibilità](../PRODUCT.md#accessibility--inclusion) e [Movimento](../DESIGN.md#motion).

### REQ-08 · Attendibilità e tono

Usare italiano professionale, prima persona per Antonio e forma impersonale verso il visitatore.
Evitare emoji e gergo superfluo. Pubblicare solo clienti, esperienze, risultati, metriche e
testimonianze reali forniti da Antonio. Omettere ciò che manca.

Fonti [Impegni editoriali](../PRODUCT.md#brand-commitments) e [Regole](../CLAUDE.md#regole).

## Questioni aperte

- Qual è il dominio definitivo da usare per gli indirizzi pubblici e i metadati?
- L'[immagine social esistente](../public/og-image.png) è quella definitiva?
  [PRODUCT.md](../PRODUCT.md#capabilities-and-constraints) indica ancora la scelta come aperta.
- I testi scritti per l'esempio di revisione del Metodo, per la fascia dei Servizi e per le
  scritte delle illustrazioni sono da confermare con Antonio.
