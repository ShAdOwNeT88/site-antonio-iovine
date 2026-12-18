import { ChangeDetectionStrategy, Component } from '@angular/core';
import { competences } from '../content';

// Competenze e stack insieme: ogni area con il suo testo e i suoi strumenti.
@Component({
  selector: 'app-competences',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-tint" id="competenze" aria-labelledby="cp-title">
      <div class="container">
        <header class="section-head">
          <h2 id="cp-title">Competenze e stack</h2>
        </header>
        <ul class="areas">
          @for (c of competences; track c.title) {
            <li class="area">
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
              <ul class="tools" [attr.aria-label]="'Strumenti per ' + c.title">
                @for (t of c.tools; track t) { <li>{{ t }}</li> }
              </ul>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Competences {
  protected readonly competences = competences;
}
