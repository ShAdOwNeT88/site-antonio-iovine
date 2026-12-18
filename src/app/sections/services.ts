import { ChangeDetectionStrategy, Component } from '@angular/core';
import { services, servicesCta } from '../content';

// Un servizio per riga, con il destinatario a sinistra; un solo invito, dopo l'elenco, porta alla sezione contatti.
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
          @for (s of services; track s.title) {
            <li class="ledger-row">
              <p class="label"><span class="sr-only">Per: </span>{{ s.for }}</p>
              <div class="ledger-main">
                <h3>{{ s.title }}</h3>
                <p>{{ s.text }}</p>
              </div>
            </li>
          }
        </ul>
        <p class="ledger-cta"><a class="btn btn-primary" href="#contatti">{{ servicesCta }}</a></p>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly services = services;
  protected readonly servicesCta = servicesCta;
}
