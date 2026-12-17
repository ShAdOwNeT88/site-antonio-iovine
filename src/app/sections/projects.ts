import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile, projects, stack } from '../content';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="progetti" aria-labelledby="p-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Progetti</p>
          <h2 id="p-title">Progetti selezionati</h2>
          <p>Esperienze e progetti completi su <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>.</p>
        </header>
        <ul class="cards cards-3">
          @for (p of projects; track p.title) {
            <li class="card">
              <span class="tag">{{ p.context }}</span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
              <ul class="chips" aria-label="Tecnologie">
                @for (t of p.tags; track t) { <li>{{ t }}</li> }
              </ul>
            </li>
          }
        </ul>
        <h3 class="stack-title">Stack</h3>
        <dl class="stack">
          @for (g of stack; track g.area) {
            <div>
              <dt>{{ g.area }}</dt>
              <dd>
                <ul class="chips chips-lg">
                  @for (t of g.items; track t) { <li>{{ t }}</li> }
                </ul>
              </dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly stack = stack;
}
