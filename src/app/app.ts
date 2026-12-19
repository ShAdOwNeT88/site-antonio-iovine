import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Method } from './sections/method';
import { Projects } from './sections/projects';
import { Career } from './sections/career';
import { Competences } from './sections/competences';
import { Services } from './sections/services';
import { Contact } from './sections/contact';
import { Footer } from './sections/footer';
import { PaletteBar } from './sections/palette-bar';
import { addStructuredData } from './structured-data';
import { revealOnScroll } from './reveal';
import { career } from './content';
import type { HeroVariant } from './palette';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Header, Hero, Method, Projects, Career, Competences, Services, Contact, Footer, PaletteBar],
  template: `
    <a class="skip-link" href="#main">Vai al contenuto</a>
    <app-header />
    <main id="main">
      <app-hero [variant]="heroVariant()" />
      <app-method />
      <app-services />
      <app-projects />
      @if (hasCareer) { <app-career /> }
      <app-competences />
      <app-contact />
    </main>
    <app-footer />
    <app-palette-bar [(variant)]="heroVariant" />
  `,
})
export class App {
  protected readonly hasCareer = career.items.length > 0;
  protected readonly heroVariant = signal<HeroVariant>('base');
  constructor() {
    addStructuredData();
    revealOnScroll();
  }
}
