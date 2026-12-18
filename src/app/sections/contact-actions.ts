import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile, whatsappUrl } from '../content';

// Le tre vie di contatto, sempre nello stesso ordine: Email (principale), WhatsApp, LinkedIn.
@Component({
  selector: 'app-contact-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'actions' },
  template: `
    <a class="btn btn-primary" [href]="'mailto:' + profile.email">Email</a>
    <a class="btn" [href]="whatsappUrl" target="_blank" rel="noopener">
      WhatsApp<span class="sr-only"> (si apre in una nuova scheda)</span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 2.5h6v6M9.5 2.5l-7 7" /></svg>
    </a>
    <a class="btn" [href]="profile.linkedin" target="_blank" rel="noopener">
      LinkedIn<span class="sr-only"> (si apre in una nuova scheda)</span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 2.5h6v6M9.5 2.5l-7 7" /></svg>
    </a>
  `,
})
export class ContactActions {
  protected readonly profile = profile;
  protected readonly whatsappUrl = whatsappUrl;
}
