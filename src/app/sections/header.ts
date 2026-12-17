import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { profile, whatsappUrl } from '../content';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.scrolled]': 'scrolled()' },
  template: `
    <nav class="container nav" aria-label="Principale">
      <a class="brand" href="#top">{{ profile.name }}<span class="dot">.</span></a>
      <button class="menu-toggle" type="button" [attr.aria-expanded]="open()" aria-controls="menu"
              (click)="open.set(!open())">
        <span class="sr-only">Menu</span><span aria-hidden="true">☰</span>
      </button>
      <ul id="menu" class="links" [class.open]="open()" (click)="open.set(false)">
        <li><a href="#approccio">Approccio</a></li>
        <li><a href="#competenze">Competenze</a></li>
        <li><a href="#metodo">Metodo</a></li>
        <li><a href="#servizi">Servizi</a></li>
        <li><a href="#progetti">Progetti</a></li>
        <li><a class="btn btn-sm" [href]="whatsappUrl" target="_blank" rel="noopener">Contattami</a></li>
      </ul>
    </nav>
  `,
})
export class Header {
  protected readonly profile = profile;
  protected readonly whatsappUrl = whatsappUrl;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }
}
