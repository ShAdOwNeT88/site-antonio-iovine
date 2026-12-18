import { ChangeDetectionStrategy, Component } from '@angular/core';
import { career } from '../content';

// Il percorso come linea del tempo: un nodo per azienda, pieno se il lavoro è in corso e vuoto se è concluso
// (lo stesso segno dello stack nel tempo). Per ogni azienda: nome e anni sulla stessa riga, ruolo (o ruoli) e luogo,
// poi una riga su cosa facevo.
@Component({
  selector: 'app-career',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="percorso" aria-labelledby="cr-title">
      <div class="container">
        <header class="section-head section-head-split">
          <h2 id="cr-title">{{ career.title }}</h2>
          @if (career.text) { <p>{{ career.text }}</p> }
        </header>
        <ol class="career">
          @for (c of items; track c.company + c.years; let i = $index) {
            <li class="career-item" [class.career-now]="c.current" [style.--i]="i">
              <div class="career-head">
                <h3>{{ c.company }}</h3>
                <p class="career-years"><span class="sr-only">Periodo: </span>{{ c.years }}</p>
              </div>
              @if (c.role) { <p class="career-role">{{ c.role }}</p> }
              @if (c.roles?.length) {
                <ul class="career-roles">
                  @for (r of c.roles; track r.title) { <li><span class="career-role">{{ r.title }}</span><span class="years">{{ r.years }}</span></li> }
                </ul>
              }
              @if (c.place) { <p class="career-place"><span class="sr-only">Luogo: </span>{{ c.place }}</p> }
              @if (c.text) { <p class="career-text">{{ c.text }}</p> }
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Career {
  protected readonly career = career;
  // In corso: gli anni arrivano a "oggi".
  protected readonly items = career.items.map((c) => ({ ...c, current: /oggi/i.test(c.years) }));
}
