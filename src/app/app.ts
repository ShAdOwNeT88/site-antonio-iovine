import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Principles } from './sections/principles';
import { Method } from './sections/method';
import { Projects } from './sections/projects';
import { Competences } from './sections/competences';
import { Services } from './sections/services';
import { Contact } from './sections/contact';
import { Footer } from './sections/footer';
import { addStructuredData } from './structured-data';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Header, Hero, Principles, Method, Projects, Competences, Services, Contact, Footer],
  template: `
    <a class="skip-link" href="#main">Vai al contenuto</a>
    <app-header />
    <main id="main">
      <app-hero />
      <app-principles />
      <app-method />
      <app-services />
      <app-projects />
      <app-competences />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class App {
  constructor() {
    addStructuredData();
  }
}
