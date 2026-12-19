import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, model, signal } from '@angular/core';
import { HERO_VARIANTS, type HeroVariant, PALETTES, PaletteStore, paletteDemoEnabled } from '../palette';

// In locale e con ?colori si possono confrontare le varianti. Il prerender mantiene la hero di base.
@Component({
  selector: 'app-palette-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enabled()) {
      <aside class="demo-bar" [class.collapsed]="collapsed()" aria-label="Anteprima del sito">
        <div class="demo-options" id="demo-options" [hidden]="collapsed()">
          <div class="demo-heroes" role="group" aria-label="Varianti della hero">
            <span class="demo-label">Hero</span>
            @for (v of variants; track v.key) {
              <button type="button" [attr.aria-pressed]="variant() === v.key" (click)="select(v.key)">
                {{ v.label }}
              </button>
            }
          </div>
          <div class="demo-colors" role="group" aria-label="Palette">
            <span class="demo-label">Colori</span>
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
          </div>
        </div>
        <button class="demo-toggle" type="button" aria-controls="demo-options"
                [attr.aria-expanded]="!collapsed()" (click)="collapsed.set(!collapsed())">
          <span class="sr-only">{{ collapsed() ? 'Mostra barra' : 'Riduci barra' }}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            @if (collapsed()) { <path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/> }
            @else { <path d="m6 9 6 6 6-6"/> }
          </svg>
        </button>
      </aside>
    }
  `,
})
export class PaletteBar {
  readonly variant = model.required<HeroVariant>();
  protected readonly variants = HERO_VARIANTS;
  protected readonly palettes = PALETTES;
  protected readonly store = inject(PaletteStore);
  protected readonly collapsed = signal(false);
  protected readonly enabled = signal(false);
  protected readonly name = computed(() => PALETTES.find((p) => p.key === this.store.current())?.name ?? '');

  constructor() {
    afterNextRender(() => {
      if (!paletteDemoEnabled()) return;
      const requested = new URLSearchParams(location.search).get('hero');
      this.variant.set(HERO_VARIANTS.find((v) => v.key === requested)?.key ?? 'spalle');
      this.enabled.set(true);
    });
  }

  protected select(key: HeroVariant) {
    this.variant.set(key);
    const url = new URL(location.href);
    url.searchParams.set('hero', key);
    url.hash = '';
    history.replaceState(history.state, '', url);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
