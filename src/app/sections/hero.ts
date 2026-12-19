import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { clients, competences, hero, profile } from '../content';
import type { HeroVariant } from '../palette';
import { ContactActions } from './contact-actions';

// Loghi dei clienti di peso simile: --lw e --lh vengono dal rapporto larghezza / altezza (aspect).
// Con la stessa area le scritte larghe diventerebbero troppo basse: l'altezza scende solo con aspect^0.35.
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactActions],
  template: `
    <section class="hero" id="top" aria-labelledby="hero-title" [class.hero-overlap]="variant() !== 'base'">
      @if (variant() !== 'base') {
        <span class="hero-echo" aria-hidden="true">{{ firstName }}</span>
      }
      <div class="container hero-head">
        <h1 id="hero-title" class="hero-title">{{ profile.name }}</h1>
        <div class="hero-intro">
          <div class="hero-work">
            <p class="hero-role">
              @if (variant() === 'base') {
                @for (part of roleParts; track part; let last = $last) {
                  <span>{{ part }}</span>@if (!last) {&ngsp;}
                }
              } @else {
                {{ hero.introduction }}
              }
            </p>
            <a class="btn btn-primary" href="#progetti">
              {{ hero.projectsLabel }}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M5 19h14V5" /></svg>
            </a>
          </div>
          @if (variant() === 'base') {
            <img class="hero-photo" [src]="hero.photo" width="1122" height="1402" alt="" fetchpriority="high" />
            <div class="hero-approach">
              <p class="hero-message"><span>{{ hero.title }}</span>&ngsp;{{ hero.highlight }}</p>
              <a class="btn" href="#metodo">
                {{ hero.methodLabel }}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M5 19h14V5" /></svg>
              </a>
            </div>
          } @else {
            <div class="hero-cutout">
              @if (variant() === 'spalle') {
                <img [src]="hero.backPhoto" width="1254" height="1254" alt="" fetchpriority="high" />
              } @else {
                <img class="hero-front" [src]="hero.photo" width="1122" height="1402" alt="" fetchpriority="high" />
              }
            </div>
            <ul class="hero-areas" aria-label="Competenze">
              @for (area of areas; track area.id) {
                <li><a [href]="'#' + area.id">{{ area.title }}</a></li>
              }
            </ul>
          }
        </div>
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
      <div class="container hero-foot">
        <div>
          <p>{{ hero.text }}</p>
          @if (variant() !== 'base') {
            <p class="hero-summary">{{ hero.title }} {{ hero.highlight }} <a class="link" href="#metodo">{{ hero.methodLabel }}</a></p>
          }
        </div>
        <app-contact-actions />
      </div>
    </section>
  `,
})
export class Hero {
  readonly variant = input<HeroVariant>('base');
  protected readonly firstName = profile.name.split(' ')[0];
  protected readonly areas = competences;
  protected readonly hero = hero;
  protected readonly profile = profile;
  protected readonly logos = clients.map((c) => {
    const a = c.aspect ?? 1;
    const w = a ** 0.65;
    const h = a ** -0.35;
    return { ...c, w, h, width: Math.round(40 * w), height: Math.round(40 * h) };
  });
  // La specializzazione occupa una riga distinta.
  protected readonly roleParts = profile.role.split(' · ');
}
