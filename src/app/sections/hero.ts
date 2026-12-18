import { ChangeDetectionStrategy, Component } from '@angular/core';
import { clients, hero, profile } from '../content';
import { ContactActions } from './contact-actions';
import { ReviewMark } from './review-mark';

type Token = { text: string; i: number };

// Divide le righe in token e numera i token in sequenza, per l'animazione a cascata.
function tokenize(lines: string[]): Token[][] {
  let i = 0;
  return lines.map((line) => line.split(' ').map((text) => ({ text, i: i++ })));
}

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactActions, ReviewMark],
  template: `
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="container review">
        <h1 id="hero-title" class="tokens">
          <span class="line">
            @for (t of proposed; track t.i) { <span class="t" [style.--i]="t.i">{{ t.text }}</span>&ngsp; }
          </span>
          <!-- I gettoni scartati sono disegnati dal CSS (data-t): la frase non entra nel testo dell'h1
               letto da motori di ricerca, modalità lettura, copia-incolla e riassunti AI. -->
          <del class="line rejected" aria-hidden="true">
            @for (t of rejected; track t.i) { <span class="t" [style.--i]="t.i" [attr.data-t]="t.text"></span>&ngsp; }
          </del>
          <span class="line approved">
            @for (t of approved; track t.i) { <span class="t" [style.--i]="t.i">{{ t.text }}</span>&ngsp; }
          </span>
        </h1>
        <div class="notes">
          <p class="note note-no"><app-review-mark kind="no" /><strong>{{ hero.rejectedNote.label }}</strong><span class="sr-only"> la proposta «{{ hero.rejected }}»:</span> {{ hero.rejectedNote.text }}</p>
          <p class="note note-ok"><app-review-mark kind="ok" /><strong>{{ hero.approvedNote.label }}</strong> {{ hero.approvedNote.text }}</p>
        </div>
      </div>
      <div class="container hero-foot">
        <p class="hero-name">{{ profile.name }} <span class="hero-role">@for (r of roleParts; track r; let last = $last) {<span class="nowrap">{{ r }}</span>@if (!last) {&ngsp;·&ngsp;}}</span></p>
        <div class="lead">
          <p>{{ hero.text }}</p>
        </div>
        <app-contact-actions />
      </div>
      <div class="container clients">
        <p id="clients-title">Hanno lavorato con me</p>
        <ul aria-labelledby="clients-title">
          @for (c of clients; track c.name) {
            <li>
              @if (c.logo) { <img [src]="c.logo" [alt]="c.showName ? '' : c.name" height="32" loading="lazy" />@if (c.showName) { <span>{{ c.name }}</span> } }
              @else { {{ c.name }} }
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly hero = hero;
  protected readonly profile = profile;
  protected readonly clients = clients;
  // Il ruolo va a capo solo tra le sue parti ("Backend & Mobile" resta unito).
  protected readonly roleParts = profile.role.split(' · ');
  private readonly lines = tokenize([hero.title, hero.rejected, hero.highlight]);
  protected readonly proposed = this.lines[0];
  protected readonly rejected = this.lines[1];
  protected readonly approved = this.lines[2];
}
