import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile, whatsappUrl } from '../content';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta" id="contatti" aria-labelledby="c-title">
      <div class="container cta-inner">
        <h2 id="c-title">Parliamo del tuo progetto</h2>
        <p>Una prima call conoscitiva, senza impegno, per capire obiettivi e vincoli.</p>
        <div class="actions">
          <a class="btn btn-light" [href]="whatsappUrl" target="_blank" rel="noopener">Contattami su WhatsApp</a>
          <a class="btn btn-ghost-light" [href]="profile.linkedin" target="_blank" rel="noopener">Profilo LinkedIn</a>
        </div>
      </div>
    </section>
    <footer class="footer">
      <div class="container">
        <span>© {{ year }} {{ profile.name }} · {{ profile.role }} · {{ profile.location }}@if (profile.vatNumber) { · P.IVA {{ profile.vatNumber }} }</span>
        <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
      </div>
    </footer>
  `,
})
export class Contact {
  protected readonly profile = profile;
  protected readonly whatsappUrl = whatsappUrl;
  protected readonly year = new Date().getFullYear();
}
