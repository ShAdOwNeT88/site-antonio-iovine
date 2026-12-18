import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { profile } from '../content';

const LINKS = [
  { id: 'principi', label: 'Principi' },
  { id: 'metodo', label: 'Metodo' },
  { id: 'progetti', label: 'Progetti' },
  { id: 'competenze', label: 'Competenze' },
  { id: 'servizi', label: 'Servizi' },
];

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.scrolled]': 'scrolled()', '(document:keydown.escape)': 'close(true)' },
  template: `
    <nav class="container nav" aria-label="Principale">
      <a class="brand" href="#top">{{ profile.name }}</a>
      <ul id="menu" class="links" [class.open]="open()" (click)="close(false)">
        @for (l of links; track l.id) {
          <li><a [href]="'#' + l.id" [attr.aria-current]="current() === l.id ? 'location' : null">{{ l.label }}</a></li>
        }
      </ul>
      <a class="nav-contact" href="#contatti" [attr.aria-current]="current() === 'contatti' ? 'location' : null">Contatti</a>
      <button #toggle class="menu-toggle" type="button" [attr.aria-expanded]="open()" aria-controls="menu"
              (click)="open.set(!open())">
        <span class="sr-only">{{ open() ? 'Chiudi menu' : 'Apri menu' }}</span>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="square">
          @if (open()) { <path d="M6 6l12 12M18 6L6 18" /> } @else { <path d="M4 7h16M4 12h16M4 17h16" /> }
        </svg>
      </button>
    </nav>
  `,
})
export class Header {
  protected readonly profile = profile;
  protected readonly links = LINKS;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly current = signal<string | null>(null);
  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Solo nel browser: stato "scrolled" e sezione corrente (aria-current) per la barra di navigazione.
    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
      if (!('IntersectionObserver' in window)) return;

      const ids = [...LINKS.map((l) => l.id), 'contatti'];
      const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
      const visible = new Set<string>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
          this.current.set(ids.find((id) => visible.has(id)) ?? null);
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      sections.forEach((s) => observer.observe(s));

      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected close(restoreFocus: boolean) {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.toggle().nativeElement.focus();
  }
}
