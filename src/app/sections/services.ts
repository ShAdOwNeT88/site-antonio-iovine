import { ChangeDetectionStrategy, Component } from '@angular/core';
import { services } from '../content';

// Un servizio per riga, con il destinatario a sinistra; ogni richiesta porta alla sezione contatti.
@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="servizi" aria-labelledby="s-title">
      <div class="container">
        <header class="section-head">
          <h2 id="s-title">Servizi</h2>
        </header>
        <ul class="ledger">
          @for (s of services; track s.title; let i = $index) {
            <li class="ledger-row">
              <p class="label"><span class="sr-only">Per: </span>{{ s.for }}</p>
              <div class="ledger-main">
                <h3 [id]="'srv-' + i">{{ s.title }}</h3>
                <p>{{ s.text }}</p>
                <a class="link" href="#contatti" [attr.aria-describedby]="'srv-' + i">Parliamone</a>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly services = services;
}
