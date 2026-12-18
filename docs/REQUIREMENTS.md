# Requisiti del sito personale

Il sito aiuta committenti diretti e team software a valutare l'esperienza di Antonio Iovine nello
sviluppo backend e mobile. La priorità è rendere credibili e comprensibili competenze e metodo.
Chi desidera approfondire deve poter scegliere facilmente come contattarlo.

Il perimetro comprende la pagina pubblica, i contenuti per la ricerca e la condivisione e la
pagina di errore. L'invio dei messaggi avviene nei canali esterni scelti dal visitatore.
Per pubblico e priorità si veda [PRODUCT.md](../PRODUCT.md#product-purpose).

## Comportamento e criteri di accettazione

### REQ-01 · Presentazione

- L'apertura presenta nome, ruolo, foto piccola, attività, contatti e clienti. Il titolo comunica
  che l'AI genera codice e che Antonio decide cosa arriva agli utenti.
- Il nome di ciascun cliente è leggibile anche in assenza del logo. La foto accanto al nome
  evita di ripetere l'identità di Antonio ai lettori di schermo.

Fonti [Posizionamento](../PRODUCT.md#positioning), [Hero](../DESIGN.md#hero) e
[Fascia clienti](../DESIGN.md#fascia-clienti).

### REQ-02 · Navigazione nella pagina

- Dopo la presentazione si incontrano, nell'ordine, Metodo, Servizi, Progetti, Percorso,
  Competenze e Contatti. Il piè di pagina segue il contenuto principale.
- Le voci puntano a `#metodo`, `#servizi`, `#progetti`, `#percorso`, `#competenze` e
  `#contatti`. Se mancano le esperienze professionali, sia Percorso sia la sua voce sono assenti.
- La navigazione indica la sezione corrente. Nel menu a scomparsa il focus passa al primo link
  all'apertura. Esc chiude il menu e riporta il focus sul pulsante. Anche la scelta di una voce,
  un clic esterno o lo scorrimento chiudono il menu.

Fonti [Vincoli del sito](../PRODUCT.md#capabilities-and-constraints),
[Navigazione](../DESIGN.md#navigation) e [Percorso](../DESIGN.md#registro-progetti-servizi-percorso).

### REQ-03 · Metodo e servizi

- Per ogni passo del metodo si capisce chi se ne occupa e cosa consegna. L'AI propone il
  codice e i test. Antonio definisce gli obiettivi e la specifica, poi verifica il lavoro
  e decide cosa approvare o scartare. La sezione spiega anche i principi di lavoro.
- Per ciascun servizio sono riconoscibili il destinatario e il lavoro offerto. L'invito a
  proseguire porta alla sezione Contatti.

Fonti [Principi di prodotto](../PRODUCT.md#product-principles), [Metodo](../DESIGN.md#metodo)
e [Servizi](../DESIGN.md#registro-progetti-servizi-percorso).

### REQ-04 · Progetti, percorso e competenze

- I progetti in evidenza presentano descrizione e dettagli disponibili. Se mancano ruolo,
  risultati o URL, la riga omette il relativo campo o collegamento. Per i progetti precedenti
  bastano anni, nome e ambito.
- Il percorso distingue esperienze in corso e concluse e consente più ruoli presso una stessa
  azienda. Le competenze sono raggruppate per area. Il grafico distingue tecnologie ancora
  utilizzate ed esperienze passate.

Fonti [Gestione dei contenuti](../README.md#modificare-i-contenuti),
[Progetti e percorso](../DESIGN.md#registro-progetti-servizi-percorso) e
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

## Qualità e vincoli

### REQ-07 · Accessibilità

Verificare su desktop e mobile la struttura semantica, un solo `h1`, sezioni associate al titolo
con `aria-labelledby`, alternative testuali appropriate e focus visibile da tastiera. Con
`prefers-reduced-motion: reduce` i contenuti devono restare leggibili senza animazioni.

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
