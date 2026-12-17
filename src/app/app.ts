import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Principles } from './sections/principles';
import { Competences } from './sections/competences';
import { Method } from './sections/method';
import { Services } from './sections/services';
import { Projects } from './sections/projects';
import { Contact } from './sections/contact';
import { addStructuredData } from './structured-data';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Header, Hero, Principles, Competences, Method, Services, Projects, Contact],
  template: `
    <a class="skip-link" href="#main">Vai al contenuto</a>
    <app-header />
    <main id="main">
      <app-hero />
      <app-principles />
      <app-competences />
      <app-method />
      <app-services />
      <app-projects />
    </main>
    <app-contact />
  `,
})
export class App {
  constructor() {
    addStructuredData();
  }
}
