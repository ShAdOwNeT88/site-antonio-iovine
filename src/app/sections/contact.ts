import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contact, profile } from '../content';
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
          <p class="contact-email"><a [href]="'mailto:' + profile.email">{{ profile.email }}</a></p>
        </div>
        <app-contact-actions />
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly contact = contact;
  protected readonly profile = profile;
}
