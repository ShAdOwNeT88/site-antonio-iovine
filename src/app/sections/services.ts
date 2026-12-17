import { ChangeDetectionStrategy, Component } from '@angular/core';
import { services, whatsappUrl } from '../content';

@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-alt" id="servizi" aria-labelledby="s-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Collaborazioni</p>
          <h2 id="s-title">Servizi</h2>
        </header>
        <ul class="cards cards-flow">
          @for (s of services; track s.title) {
            <li class="card card-service">
              <span class="tag">{{ s.for }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
              <a class="link" [href]="whatsappUrl" target="_blank" rel="noopener">Richiedi informazioni →</a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly services = services;
  protected readonly whatsappUrl = whatsappUrl;
}
