import {
  ChangeDetectionStrategy, Component, DestroyRef, computed, ElementRef, Injector, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { career, profile } from '../content';
import { Logo } from '../logo';

// Ogni voce porta a una sezione con lo stesso nome; also permette a una voce di restare attiva in più sezioni.
// Percorso compare solo quando ci sono dati (come la sua sezione).
const LINKS: { id: string; label: string; also?: string[] }[] = [
  { id: 'metodo', label: 'Metodo' },
  { id: 'servizi', label: 'Servizi' },
  { id: 'progetti', label: 'Progetti' },
  ...(career.items.length ? [{ id: 'percorso', label: 'Percorso' }] : []),
  { id: 'competenze', label: 'Competenze' },
];

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Logo],
  host: {
    '[class.scrolled]': 'scrolled()',
    '[class.has-current]': '!!currentLabel()',
    '(document:keydown.escape)': 'close(true)',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <nav class="container nav" aria-label="Principale">
      <a class="brand" href="#top" (click)="close(false)"><svg appLogo width="37" height="24"></svg><span class="brand-name">{{ profile.name }}</span></a>
      <!-- Sotto i 960px, a menu chiuso, la sezione corrente resta visibile accanto al nome. -->
      @if (currentLabel(); as label) { <span class="nav-current" aria-hidden="true">{{ label }}</span> }
      <button #toggle class="menu-toggle" type="button" [attr.aria-expanded]="open()" aria-controls="menu"
              (click)="toggleMenu()">
        <span class="sr-only">{{ open() ? 'Chiudi menu' : 'Apri menu' }}</span>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="square">
          @if (open()) { <path d="M6 6l12 12M18 6L6 18" /> } @else { <path d="M4 7h16M4 12h16M4 17h16" /> }
        </svg>
      </button>
      <ul #menu id="menu" class="links" [class.open]="open()" (click)="close(false)">
        @for (l of links; track l.id) {
          <li><a [href]="'#' + l.id" [attr.aria-current]="isCurrent(l) ? 'location' : null">{{ l.label }}</a></li>
        }
      </ul>
      <a class="nav-contact" href="#contatti" [attr.aria-current]="current() === 'contatti' ? 'location' : null" (click)="close(false)">Contatti<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M5 5h14v14" /></svg></a>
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
  private readonly menu = viewChild.required<ElementRef<HTMLUListElement>>('menu');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Solo nel browser: stato "scrolled" e sezione corrente (aria-current) per la barra di navigazione.
    afterNextRender(() => {
      const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const onScroll = () => {
        this.scrolled.set(window.scrollY > 8);
        // In fondo alla pagina la sezione contatti può non raggiungere la fascia osservata: la si segna comunque.
        if (atBottom()) this.current.set('contatti');
        // Il menu aperto si chiude quando si scorre la pagina.
        this.close(false);
      };
      this.scrolled.set(window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true });

      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
      if (!('IntersectionObserver' in window)) return;

      const ids = [...LINKS.flatMap((l) => [l.id, ...(l.also ?? [])]), 'contatti'];
      const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
      const visible = new Set<string>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
          this.current.set(atBottom() ? 'contatti' : (ids.find((id) => visible.has(id)) ?? null));
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      sections.forEach((s) => observer.observe(s));

      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected readonly currentLabel = computed(() => LINKS.find((l) => this.isCurrent(l))?.label ?? null);

  protected isCurrent(l: { id: string; also?: string[] }) {
    const c = this.current();
    return c === l.id || (!!c && !!l.also?.includes(c));
  }

  // Aprendo il menu il focus va sul primo link, così Tab percorre le voci nell'ordine in cui si vedono.
  protected toggleMenu() {
    if (this.open()) return this.close(false);
    this.open.set(true);
    afterNextRender(() => this.menu().nativeElement.querySelector('a')?.focus(), { injector: this.injector });
  }

  // Un clic fuori dalla barra chiude il menu.
  protected onDocumentClick(event: MouseEvent) {
    // composedPath: l'icona del pulsante viene sostituita durante il clic, quindi `target` può essere già staccato.
    if (this.open() && !event.composedPath().includes(this.host.nativeElement)) this.close(false);
  }

  protected close(restoreFocus: boolean) {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.toggle().nativeElement.focus();
  }
}
