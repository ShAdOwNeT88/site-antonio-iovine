import { DestroyRef, afterNextRender, inject } from '@angular/core';

// Elementi che entrano in scena quando arrivano nello schermo: la revisione del Metodo, il bento dei servizi, la sezione
// dei progetti (tutta, perché la composizione cambia con la barra di prova e le schede vengono ricreate),
// la linea del tempo del percorso e le barre del grafico dello stack. Il contenuto è visibile di default (prerendering, script falliti): solo qui,
// nel browser e se il visitatore non ha chiesto movimento ridotto, <html> riceve la classe "motion" che nasconde
// gli elementi finché non ricevono "in".
const TARGETS = '.review, .timeline, .bento, .section-projects, .career, .career-item';

export function revealOnScroll(): void {
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => {
    if (!('IntersectionObserver' in window)) return;
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    // Ciò che è già nello schermo parte subito, nello stesso passaggio in cui si attiva "motion": nessun lampo.
    const inView = (el: HTMLElement) => el.getBoundingClientRect().top < innerHeight * 0.9;
    for (const el of targets) if (inView(el)) el.classList.add('in');
    document.documentElement.classList.add('motion');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('in');
          observer.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    for (const el of targets) if (!el.classList.contains('in')) observer.observe(el);
    destroyRef.onDestroy(() => observer.disconnect());
  });
}
