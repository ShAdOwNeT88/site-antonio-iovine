import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { profile, whatsappUrl } from '../content';

// Le tre vie di contatto, sempre nello stesso ordine: Email (principale), WhatsApp, LinkedIn.
// Sotto, l'indirizzo in chiaro (testo selezionabile, non un secondo mailto) con un pulsante per copiarlo:
// il link mailto non funziona senza un programma di posta. Se la copia non riesce, l'indirizzo viene selezionato.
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
    <p class="actions-email">
      <span #address class="address">{{ profile.email }}</span>
      <button type="button" class="copy" (click)="copy()">{{ state() === 'copied' ? 'Copiato' : 'Copia indirizzo' }}</button>
      @if (state() === 'selected') { <span class="copy-status" aria-hidden="true">Indirizzo selezionato, pronto da copiare.</span> }
      <span class="sr-only" aria-live="polite">{{ state() === 'copied' ? 'Indirizzo email copiato' : state() === 'selected' ? 'Indirizzo selezionato, pronto da copiare.' : '' }}</span>
    </p>
  `,
})
export class ContactActions {
  protected readonly profile = profile;
  protected readonly whatsappUrl = whatsappUrl;
  protected readonly state = signal<'idle' | 'copied' | 'selected'>('idle');
  private readonly address = viewChild.required<ElementRef<HTMLElement>>('address');

  protected copy() {
    const done = (s: 'copied' | 'selected') => {
      this.state.set(s);
      setTimeout(() => this.state.set('idle'), s === 'copied' ? 4000 : 6000);
    };
    // Senza API degli appunti (o con permesso negato) si seleziona il testo: copiarlo resta a un tasto.
    const select = () => {
      const range = document.createRange();
      range.selectNodeContents(this.address().nativeElement);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      done('selected');
    };
    if (!navigator.clipboard?.writeText) return select();
    navigator.clipboard.writeText(profile.email).then(() => done('copied'), select);
  }
}
