import { ChangeDetectionStrategy, Component } from '@angular/core';
import { clients, hero, profile } from '../content';
import { ContactActions } from './contact-actions';

// Il messaggio in due righe, poi chi sono (con una foto piccola, non in primo piano), le azioni di contatto e i clienti.
// Loghi dei clienti di peso simile: --lw e --lh vengono dal rapporto larghezza / altezza (aspect).
// Con la stessa area le scritte larghe diventerebbero troppo basse: l'altezza scende solo con aspect^0.35.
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
      <!-- Un riquadro per cliente, solo il logo: il nome resta nel testo alternativo. -->
      <div class="container clients">
        <ul aria-label="Hanno lavorato con me">
          @for (c of logos; track c.name) {
            <li [style.--lw]="c.w" [style.--lh]="c.h">
              @if (c.logo) { <img [src]="c.logo" [alt]="c.name" [attr.width]="c.width" [attr.height]="c.height" loading="lazy" /> }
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
  protected readonly logos = clients.map((c) => {
    const a = c.aspect ?? 1;
    const w = a ** 0.65;
    const h = a ** -0.35;
    return { ...c, w, h, width: Math.round(40 * w), height: Math.round(40 * h) };
  });
  // Il ruolo va a capo solo tra le sue parti ("Backend & Mobile" resta unito).
  protected readonly roleParts = profile.role.split(' · ');
}
