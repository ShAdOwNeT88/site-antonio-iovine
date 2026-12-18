---
version: 1
slug: "src-app-app-ts"
primary_target: "src/app/app.ts"
related_targets: []
---

# Surface brief: sito one-page (src/app/app.ts)

- **Scope:** redesign completo della one-page; mondo visivo sostitutivo (il vecchio kit gradiente AI-SaaS è anti-riferimento).
- **Emendamento dopo la quarta critique (2026-12-18, scelte dell'utente):** due voci di menu separate, Principi e Metodo; su telefono la fascia clienti sale subito dopo le note; l'estratto del metodo mostra di base solo le tre regole citate, il resto in "Estratto completo"; la riga scartata è disegnata dal CSS e resta fuori dal testo dell'h1.
- **Emendamento palette (2026-12-18, scelta dell'utente):** la palette viene dal logo `public/logo.svg`. Inchiostro e neutri nella tinta dell'indaco del logo, viola del logo (#6035ff) solo per le azioni, gradiente e ciano solo dentro il logo. Verde e rosso restano i soli colori di giudizio.
- **Emendamento "meno tecnico" (2026-12-18, scelta dell'utente):** il sito parlava a chi scrive codice; chi cerca un freelance non ha bisogno di sapere cosa c'è nei file `.md`. Riferimento di linea (non di aspetto) indicato dall'utente: brunobottazzini.github.io, per la persona al centro, il percorso e il metodo raccontato a parole. Identità visiva (logo, palette, carta chiara, tipografia) invariata. Cambia: hero con titolo in due righe al posto della revisione dei token, foto piccola accanto al nome (non in primo piano), Principi assorbiti dal Metodo ("Decido io" / "Propone l'AI", passo dell'AI in una seconda corsia), nessun estratto del `CLAUDE.md` né regole dei clienti, nuova sezione Percorso dai dati di LinkedIn, monospazio solo nei tag dello stack. L'indirizzo email con il pulsante Copia resta solo in Contatti. Questo emendamento sostituisce THESIS, FIRST VIEWPORT e FORM del contratto qui sotto, che restano come storia.
- **Mode:** Persuade.
- **Audience/job:** committenti diretti e tech lead di software house, arrivati da LinkedIn, valutano in secondi se fidarsi; poi contattano.
- **Proof:** clienti reali, progetti (ruolo/stack/anni quando forniti in `dati-da-compilare.json`), estratto reale del CLAUDE.md del sito (senza link al repo).
- **Constraints:** contenuti solo in content.ts; prerender-safe; nessuna dipendenza npm; font self-hosted (Schibsted Grotesk, JetBrains Mono, OFL); WCAG AA; registro impersonale; nessun dato inventato.
- **Sequence:** hero → metodo (con i principi) → servizi → progetti → percorso → competenze+stack → contatti (dentro main) → footer. Sequenza precedente: (Emendamento dopo la terza critique: Servizi subito dopo il Metodo, così il discorso Principi-Metodo resta unito e l'offerta arriva prima dei Progetti.)
- **Open decisions:** dati reali dei progetti e casi studio (utente); disponibilità e tempi di risposta solo se forniti.

## Direction contract

**THESIS:** Il metodo si vede, non si dichiara: il titolo è una revisione di token proposti dall'AI, dove ciò che viola la specifica è barrato e ciò che la rispetta resta. Rifiuta il kit landing AI (gradiente, alone, statistiche) e il costume da IDE.

**OWN-WORLD:** Carta bianca e inchiostro quasi nero; token come gettoni grigio chiaro (quelli dell'hero sono l'h1 e usano il carattere dei titoli; stack, strumenti e codice citato in JetBrains Mono); verde approvato e rosso scartato con funzione unica; note di revisione a margine con bordo pieno tinto; titoli in Schibsted Grotesk pesante; filetti sottili; nessuna ombra decorativa, nessuna sezione scura.

**STORY:** Il visitatore vede l'AI proporre e la specifica decidere, capisce che ogni riga in produzione è validata da chi ne risponde, verifica clienti e progetti, poi scrive (Email primaria, WhatsApp e LinkedIn alla pari).

**FIRST VIEWPORT:** Colonna larga a sinistra con tre righe di token a scala display (proposta, scarto barrato, riga approvata = h1); colonna stretta a destra con due note di revisione (Scartato / Approvato); sotto, filetto, nome, ruolo, testo breve e le tre azioni di contatto; fascia clienti subito sotto. Su telefono le note scendono subito sotto l'h1, nell'ordine Scartato poi Approvato, con lo stesso colore della riga che commentano (emendamento: intercalarle tra le righe richiederebbe display: contents sull'unico h1, che in alcune combinazioni browser/screen reader ne cancella la semantica di titolo). La riga scartata resta almeno 1.5rem.

**FORM:** Revisione dei token, pick card del secondo giro (lista grounded posizione 1); seed:c9b5df416e13a776.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
