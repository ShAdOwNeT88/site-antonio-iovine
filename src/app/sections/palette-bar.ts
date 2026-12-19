import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { PALETTES, PaletteStore, paletteDemoEnabled } from '../palette';

// Barra in basso per provare le palette sul sito vero. Strumento di sviluppo: non fa parte del sito, non compare nel
// prerendering e online solo con ?colori nell'indirizzo.
@Component({
  selector: 'app-palette-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enabled()) {
      <aside class="demo-bar" aria-label="Prova dei colori (solo in sviluppo)">
        <span class="demo-label">Colori</span>
        <span class="demo-colors" role="group" aria-label="Palette">
          @for (p of palettes; track p.key) {
            <button
              type="button"
              class="demo-swatch"
              [class.on]="p.key === store.current()"
              [attr.aria-pressed]="p.key === store.current()"
              [title]="p.name + ': ' + p.note"
              [style.--s1]="p.swatch[0]"
              [style.--s2]="p.swatch[1]"
              (click)="store.set(p.key)"
            >
              <span class="sr-only">{{ p.name }}</span>
            </button>
          }
          <span class="demo-name" aria-live="polite">{{ name() }}</span>
        </span>
      </aside>
    }
  `,
})
export class PaletteBar {
  protected readonly palettes = PALETTES;
  protected readonly store = inject(PaletteStore);
  protected readonly enabled = signal(false);
  protected readonly name = computed(() => PALETTES.find((p) => p.key === this.store.current())?.name ?? '');

  constructor() {
    afterNextRender(() => this.enabled.set(paletteDemoEnabled()));
  }
}
