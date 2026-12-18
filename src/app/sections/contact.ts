import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contact } from '../content';
import { ContactActions } from './contact-actions';

// Chiusura su fascia blu notte, come il Metodo: titolo grande, due righe e le stesse tre vie di contatto dell'hero.
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactActions],
  template: `
    <section class="section section-ink contact" id="contatti" aria-labelledby="c-title">
      <div class="container contact-inner">
        <h2 id="c-title">{{ contact.title }}</h2>
        <p>{{ contact.text }}</p>
        <app-contact-actions />
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly contact = contact;
}
