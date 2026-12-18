import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { hero, method, type ReviewWho } from '../content';
import { ReviewMark } from './review-mark';

// Chi agisce nella revisione: Antonio con la sua foto, l'agente AI con un cerchio tratteggiato (propone, non decide).
// Decorativo: il nome scritto accanto porta il significato.
@Component({
  selector: 'app-review-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'avatar', '[class.avatar-ai]': 'who() === "ai"', 'aria-hidden': 'true' },
  template: `@if (who() === 'io') {<img [src]="photo" alt="" width="28" height="28" loading="lazy" />} @else {AI}`,
})
export class ReviewAvatar {
  readonly who = input.required<ReviewWho>();
  protected readonly photo = hero.photo;
}

// Il metodo come la revisione di una modifica (una pull request), su una fascia scura: a sinistra titolo e una frase,
// a destra la scheda della revisione. Antonio scrive la specifica, l'agente AI propone le righe, Antonio le commenta
// (Approvato / Scartato), l'AI corregge e lui approva. Il codice è un esempio di poche righe: il senso sta nei commenti.
// --i ordina l'entrata in scena dei pezzi della scheda (reveal.ts).
@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReviewMark, ReviewAvatar],
  template: `
    <section class="section section-ink" id="metodo" aria-labelledby="m-title">
      <div class="container method">
        <header class="method-head">
          <h2 id="m-title">{{ method.title }}</h2>
          <p>{{ method.text }} <span class="nowrap">{{ method.term }}</span>.</p>
        </header>
        <figure class="review" aria-labelledby="m-review" [style.--strike]="last">
          <p class="sr-only" id="m-review">{{ r.label }}</p>
          <ol class="review-log">
            <li class="event" [style.--i]="0">
              <app-review-avatar who="io" />
              <div>
                <p class="event-text"><strong>{{ method.names.io }}</strong> {{ r.spec.action }}</p>
                <p class="spec">{{ r.spec.text }}</p>
              </div>
            </li>
            <li class="event" [style.--i]="1">
              <app-review-avatar who="ai" />
              <p class="event-text"><strong>{{ method.names.ai }}</strong> {{ r.proposal }}</p>
            </li>
          </ol>
          <div class="diff-file" [style.--i]="2">
            <p class="diff-head">
              <span class="diff-name">{{ r.file }}</span>
              <span class="diff-stat"><span class="diff-stat-add">+{{ added }}</span> <span class="diff-stat-del">−{{ removed }}</span><span class="sr-only"> righe</span></span>
            </p>
            <ol class="diff">
              @for (l of lines; track $index) {
                <li class="diff-line" [class.diff-add]="l.kind === 'add'" [class.diff-del]="l.kind === 'del'" [class.diff-rejected]="l.comment?.verdict === 'no'">
                  <span class="diff-ln" aria-hidden="true">{{ l.old }}</span><span class="diff-ln" aria-hidden="true">{{ l.new }}</span><span class="diff-sign" aria-hidden="true">{{ l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : '' }}</span>@if (l.kind !== 'ctx') {<span class="sr-only">{{ l.kind === 'add' ? 'Riga aggiunta: ' : 'Riga tolta: ' }}</span>}<code>{{ l.code }}</code>
                </li>
                @if (l.comment; as c) {
                  <li class="diff-comment" [class.diff-comment-no]="c.verdict === 'no'" [style.--i]="l.step">
                    <p class="diff-comment-head">
                      <app-review-avatar who="io" />
                      <strong>{{ method.names.io }}</strong>
                      <span class="verdict" [class.verdict-ok]="c.verdict === 'ok'" [class.verdict-no]="c.verdict === 'no'"><app-review-mark [kind]="c.verdict" />{{ method.verdicts[c.verdict] }}</span>
                    </p>
                    <p class="diff-comment-text">{{ c.text }}</p>
                  </li>
                }
              }
            </ol>
          </div>
          <ol class="review-log">
            <li class="event" [style.--i]="last">
              <app-review-avatar who="ai" />
              <p class="event-text"><strong>{{ method.names.ai }}</strong> {{ r.fix }}</p>
            </li>
            <li class="event event-approve" [style.--i]="last + 1">
              <app-review-avatar who="io" />
              <div>
                <p class="event-text"><strong>{{ method.names.io }}</strong> {{ r.approval }}</p>
                <p class="review-status"><app-review-mark kind="ok" />{{ r.status }}</p>
              </div>
            </li>
          </ol>
        </figure>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly method = method;
  protected readonly r = method.review;
  // I commenti entrano in scena uno dopo l'altro, dopo il file; poi la correzione e l'approvazione.
  protected readonly lines = (() => {
    let step = 3;
    return method.review.lines.map((l) => ({ ...l, step: l.comment ? step++ : 0 }));
  })();
  protected readonly last = 3 + method.review.lines.filter((l) => l.comment).length;
  protected readonly added = method.review.lines.filter((l) => l.kind === 'add').length;
  protected readonly removed = method.review.lines.filter((l) => l.kind === 'del').length;
}
