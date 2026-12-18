import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Simboli a tratto per le illustrazioni dei Servizi, da Lucide (ISC), scritti nella pagina così prendono il colore del
// testo. "pointer" è la freccia del mouse, piena con il bordo color carta. Sempre decorativi.
export type GlyphName = 'file' | 'users' | 'lock' | 'check' | 'rocket' | 'pointer';

@Component({
  selector: 'svg[appGlyph]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'glyph',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false',
  },
  template: `
    @switch (name()) {
      @case ('file') {
        <svg:path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <svg:path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8M16 13H8M16 17H8" />
      }
      @case ('users') {
        <svg:path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87" />
        <svg:circle cx="9" cy="7" r="4" />
      }
      @case ('lock') {
        <svg:rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <svg:path d="M7 11V7a5 5 0 0 1 10 0v4" />
      }
      @case ('check') { <svg:path d="M20 6 9 17l-5-5" /> }
      @case ('rocket') {
        <svg:path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
        <svg:path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
      }
      @case ('pointer') {
        <svg:path class="glyph-fill" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
      }
    }
  `,
})
export class Glyph {
  readonly name = input.required<GlyphName>({ alias: 'appGlyph' });
}
