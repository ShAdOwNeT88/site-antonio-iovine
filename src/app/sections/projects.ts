import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile, projects } from '../content';

// Un progetto per riga: a sinistra il cartellino (anni, ambito, ruolo), a destra descrizione, stack e temi.
@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="progetti" aria-labelledby="p-title">
      <div class="container">
        <header class="section-head">
          <h2 id="p-title">Progetti selezionati</h2>
          <p>Esperienze e progetti completi su <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (si apre in una nuova scheda)</span></a>.</p>
        </header>
        <ul class="ledger">
          @for (p of projects; track p.title) {
            <li class="ledger-row">
              <dl class="label">
                <div><dt class="sr-only">Periodo</dt><dd class="years">{{ p.years }}</dd></div>
                <div><dt class="sr-only">Ambito</dt><dd>{{ p.area }}</dd></div>
                @if (p.role) { <div><dt class="sr-only">Ruolo</dt><dd>{{ p.role }}</dd></div> }
              </dl>
              <div class="ledger-main">
                <h3>{{ p.title }}</h3>
                <p>{{ p.text }}</p>
                @if (p.results?.length) {
                  <ul class="results">@for (r of p.results; track r) { <li>{{ r }}</li> }</ul>
                }
                @if (p.stack.length || p.topics.length) {
                  <dl class="facts">
                    @if (p.stack.length) { <div><dt>Stack</dt><dd><ul class="tools">@for (t of p.stack; track t) { <li>{{ t }}</li> }</ul></dd></div> }
                    @if (p.topics.length) { <div><dt>Temi</dt><dd>{{ p.topics.join(' · ') }}</dd></div> }
                  </dl>
                }
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly profile = profile;
  protected readonly projects = projects;
}
