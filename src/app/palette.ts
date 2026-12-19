import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

// Palette da provare con la barra in basso (sections/palette-bar.ts), strumento di sviluppo: il sito pubblicato usa solo
// la palette di :root. I valori alternativi stanno in styles.scss come blocchi html[data-colore='<chiave>'] che
// sovrascrivono le variabili di :root; "neutro" è la palette del sito e non ha blocco. Uno script in index.html applica
// la scelta salvata prima che la pagina compaia.
export interface Palette {
  readonly key: string;
  readonly name: string;
  /** Due colori per il pallino della barra: inchiostro e azione. */
  readonly swatch: readonly [string, string];
  readonly note: string;
}

export const PALETTES: readonly Palette[] = [
  { key: 'neutro', name: 'Carta e nero', swatch: ['#141414', '#f3f1ed'], note: 'La palette del sito: nessun colore proprio, il colore viene dai progetti e dalle tecnologie.' },
  { key: 'blu', name: 'Blu notte e blu', swatch: ['#191970', '#0000ff'], note: 'La palette del logo originale.' },
  { key: 'vermiglio', name: 'Vermiglio', swatch: ['#1f1a17', '#d9381e'], note: 'Nero caldo, carta avorio e rosso vermiglio per le azioni.' },
  { key: 'giallo', name: 'Grafite e giallo', swatch: ['#18181b', '#ffd000'], note: 'Grafite e giallo segnaletica per pulsanti e fascia, con il testo scuro sopra.' },
  { key: 'bosco', name: 'Bosco e arancio', swatch: ['#13352b', '#c2501a'], note: 'Verde bosco per testi e fasce, arancio bruciato per le azioni.' },
];

export const DEFAULT_PALETTE = 'neutro';
export const PALETTE_STORAGE_KEY = 'ai-colore';

export const HERO_VARIANTS = [
  { key: 'base', label: 'Base' },
  { key: 'spalle', label: 'Di spalle' },
  { key: 'frontale', label: 'Frontale' },
] as const;
export type HeroVariant = typeof HERO_VARIANTS[number]['key'];

// La barra compare solo in sviluppo: in locale (anche dal telefono sulla rete di casa) o con ?colori nell'indirizzo.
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
