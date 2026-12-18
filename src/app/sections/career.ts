import { ChangeDetectionStrategy, Component } from '@angular/core';
import { career } from '../content';

// Il percorso professionale come registro: a sinistra anni e luogo, a destra azienda, ruolo (o ruoli) e una riga su cosa facevo.
@Component({
  selector: 'app-career',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="percorso" aria-labelledby="cr-title">
      <div class="container">
        <header class="section-head">
          <h2 id="cr-title">{{ career.title }}</h2>
          @if (career.text) { <p>{{ career.text }}</p> }
        </header>
        <ol class="ledger">
          @for (c of career.items; track c.company + c.years) {
            <li class="ledger-row">
              <dl class="label">
                <div><dt class="sr-only">Periodo</dt><dd class="years">{{ c.years }}</dd></div>
                @if (c.place) { <div><dt class="sr-only">Luogo</dt><dd>{{ c.place }}</dd></div> }
              </dl>
              <div class="ledger-main">
                <h3>{{ c.company }}</h3>
                @if (c.role) { <p class="career-role">{{ c.role }}</p> }
                @if (c.roles?.length) {
                  <ul class="career-roles">
                    @for (r of c.roles; track r.title) { <li><span class="career-role">{{ r.title }}</span><span class="years">{{ r.years }}</span></li> }
                  </ul>
                }
                @if (c.text) { <p>{{ c.text }}</p> }
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Career {
  protected readonly career = career;
}
