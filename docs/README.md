# Documentazione del sito di Antonio Iovine

Il sito ha un unico percorso di lettura, dalla presentazione al contatto. Le sezioni condividono
contenuti e navigazione, quindi i requisiti e l'implementazione sono documentati a livello di sito.

| Per sapere… | Consultare |
|---|---|
| Cosa deve poter fare il visitatore e come verificarlo | [Requisiti](REQUIREMENTS.md) |
| Come funziona il sito, come provarlo e come viene pubblicato | [Documentazione tecnica](TECHNICAL.md) |
| Perché sono state fatte le scelte principali | [Registro delle decisioni](DECISIONS.md) |
| Quali fatti sono stati verificati prima di progettare una modifica | [Ricerche](research/) |
| Quale soluzione è stata accettata per una modifica | [Specifiche](specs/) |
| Quali passi sono stati previsti per realizzarla | [Piani](plans/) |

## Riferimenti del progetto

- Il [README del progetto](../README.md) descrive l'avvio, la modifica dei contenuti e la pubblicazione.
- [PRODUCT.md](../PRODUCT.md) definisce pubblico, posizionamento, obiettivi e materiali disponibili.
- [DESIGN.md](../DESIGN.md) descrive le scelte visive e le interazioni. I valori estesi sono in
  [design.json](../.impeccable/design.json).

## Come documentare una modifica

1. Se serve un'indagine, datarla e separare fatti verificati, proposte e questioni aperte in
   `research/`. Aggiornarla solo finché una specifica non la usa come fonte.
2. Salvare la specifica accettata in `specs/`, collegando la ricerca pertinente. Conservare il
   piano di implementazione in `plans/`. Specifiche e piani restano come documenti storici.
3. Dopo la verifica, aggiornare i requisiti e la descrizione tecnica nella stessa modifica.
   Mantenere gli identificativi dei requisiti e sostituire le informazioni superate. Distinguere
   sempre le osservazioni sul codice dalle scelte di prodotto confermate.
4. Per una decisione con effetti duraturi, aggiungere una voce datata al registro con la fonte e
   le conseguenze. Se cambia, collegare la nuova decisione a quella precedente.

Usare collegamenti relativi al repository. Evitare credenziali, dettagli di accesso e copie dei
dati personali presenti nei contenuti.
