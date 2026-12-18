import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

// Palette da provare con la barra in basso (sections/palette-bar.ts), solo in anteprima: da togliere, insieme alla barra,
// quando la palette è scelta. I valori stanno in styles.scss come blocchi html[data-colore='<chiave>'] che sovrascrivono
// le variabili di :root; "blu" è il sito com'è oggi e non ha blocco. Uno script in index.html applica la scelta salvata
// prima che la pagina compaia.
export interface Palette {
  readonly key: string;
  readonly name: string;
  /** Due colori per il pallino della barra: inchiostro e azione. */
  readonly swatch: readonly [string, string];
  readonly note: string;
}

export const PALETTES: readonly Palette[] = [
  { key: 'blu', name: 'Blu notte e blu', swatch: ['#191970', '#0000ff'], note: 'Il sito com\'è oggi.' },
  { key: 'vermiglio', name: 'Vermiglio', swatch: ['#1f1a17', '#d9381e'], note: 'Nero caldo, carta avorio e rosso vermiglio per le azioni.' },
  { key: 'giallo', name: 'Grafite e giallo', swatch: ['#18181b', '#ffd000'], note: 'Grafite e giallo segnaletica per pulsanti e fascia, con il testo scuro sopra.' },
  { key: 'bosco', name: 'Bosco e arancio', swatch: ['#13352b', '#c2501a'], note: 'Verde bosco per testi e fasce, arancio bruciato per le azioni.' },
  { key: 'neutro', name: 'Carta e nero', swatch: ['#141414', '#f3f1ed'], note: 'Nessun colore proprio: il colore viene dai progetti e dalle tecnologie.' },
];

export const DEFAULT_PALETTE = 'blu';
export const PALETTE_STORAGE_KEY = 'ai-colore';

// La barra compare solo in anteprima: in locale (anche dal telefono sulla rete di casa) o con ?colori nell'indirizzo.
// Va chiamata solo nel browser. La stessa regola è ripetuta nello script di index.html.
export function paletteDemoEnabled(): boolean {
  return /^(localhost|127\.|192\.168\.|10\.|\[::1\])/.test(location.hostname) || new URLSearchParams(location.search).has('colori');
}

@Injectable({ providedIn: 'root' })
export class PaletteStore {
  private readonly doc = inject(DOCUMENT);
  readonly current = signal(this.read());

  set(key: string): void {
    if (!PALETTES.some((p) => p.key === key)) return;
    this.current.set(key);
    this.doc.documentElement.setAttribute('data-colore', key);
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, key);
    } catch {
      /* navigazione privata: la scelta vale solo per questa pagina */
    }
  }

  private read(): string {
    const fromDom = this.doc.documentElement.getAttribute('data-colore');
    return fromDom && PALETTES.some((p) => p.key === fromDom) ? fromDom : DEFAULT_PALETTE;
  }
}
