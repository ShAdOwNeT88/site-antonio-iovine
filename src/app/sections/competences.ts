import { ChangeDetectionStrategy, Component } from '@angular/core';
import { competences } from '../content';

@Component({
  selector: 'app-competences',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-alt" id="competenze" aria-labelledby="cp-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Competenze</p>
          <h2 id="cp-title">Ingegneria del software e governance dell'AI</h2>
        </header>
        <ul class="cards">
          @for (c of competences; track c.title) {
            <li class="card card-accent">
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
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
