import { ChangeDetectionStrategy, Component } from '@angular/core';
import { clients, hero, profile } from '../content';
import { ContactActions } from './contact-actions';

// Il messaggio in due righe, poi chi sono (con una foto piccola, non in primo piano), le azioni di contatto e i clienti.
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactActions],
  template: `
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="container hero-head">
        <h1 id="hero-title" class="hero-title">
          <span class="hero-premise">{{ hero.title }}</span>&ngsp;<span class="hero-claim">{{ hero.highlight }}</span>
        </h1>
      </div>
      <div class="container hero-foot">
        <div class="hero-id">
          <img class="hero-photo" [src]="hero.photo" alt="" width="64" height="64" />
          <p class="hero-name">{{ profile.name }} <span class="hero-role">@for (r of roleParts; track r; let last = $last) {<span class="nowrap">{{ r }}</span>@if (!last) {&ngsp;·&ngsp;}}</span></p>
        </div>
        <div class="lead">
          <p>{{ hero.text }}</p>
        </div>
        <app-contact-actions />
      </div>
      <div class="container clients">
        <p id="clients-title">Hanno lavorato con me</p>
        <ul aria-labelledby="clients-title">
          @for (c of clients; track c.name) {
            <li>
              @if (c.logo) { <img [src]="c.logo" [alt]="c.showName ? '' : c.name" height="32" loading="lazy" />@if (c.showName) { <span>{{ c.name }}</span> } }
              @else { {{ c.name }} }
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly hero = hero;
  protected readonly profile = profile;
  protected readonly clients = clients;
  // Il ruolo va a capo solo tra le sue parti ("Backend & Mobile" resta unito).
  protected readonly roleParts = profile.role.split(' · ');
}
