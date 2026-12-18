import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contact } from '../content';
import { ContactActions } from './contact-actions';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactActions],
  template: `
    <section class="section contact" id="contatti" aria-labelledby="c-title">
      <div class="container contact-inner">
        <div>
          <h2 id="c-title">{{ contact.title }}</h2>
          <p>{{ contact.text }}</p>
        </div>
        <app-contact-actions />
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly contact = contact;
}
