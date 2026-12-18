import { ChangeDetectionStrategy, Component } from '@angular/core';

// Il nastro del logo (lo stesso disegno di public/logo.svg) scritto nella pagina, così i colori vengono da variabili CSS
// (--logo-ink, --logo-fold, --logo-accent in styles.scss) e possono seguire la palette provata con la barra dei colori.
// Decorativo: accanto c'è sempre il nome scritto. Uso: <svg appLogo class="..." width="37" height="24"></svg>.
@Component({
  selector: 'svg[appLogo]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { viewBox: '0 0 436 280', 'aria-hidden': 'true', focusable: 'false' },
  template: `
    <svg:path class="logo-fold" d="M286 0 336 86H310L270 159 226 86Z" />
    <svg:path class="logo-ink" d="M0 280 162 0H286L124 280Z" />
    <svg:path class="logo-ink" d="M364 155 436 280H338L315 240Z" />
    <svg:path class="logo-fold" d="M364 155 338 280 315 240Z" />
    <svg:path class="logo-accent" d="M213 280 316 93H388L285 280Z" />
  `,
})
export class Logo {}
