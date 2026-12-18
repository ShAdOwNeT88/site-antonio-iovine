import { ChangeDetectionStrategy, Component } from '@angular/core';
import { method } from '../content';
import { ReviewMark } from './review-mark';

// Il metodo in card: una per passo, con chi se ne occupa in fondo. La card dell'AI è tratteggiata e senza fondo:
// è una proposta, non ancora approvata. Sotto, la catena di cosa consegna ogni passo, poi come lavoro, in righe.
@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReviewMark],
  template: `
    <section class="section section-tint" id="metodo" aria-labelledby="m-title">
      <div class="container">
        <header class="section-head">
          <h2 id="m-title">{{ method.title }}</h2>
          <p>{{ method.text }}</p>
        </header>
        <ol class="steps">
          @for (s of method.steps; track s.title; let i = $index) {
            <li class="step" [class.step-ai]="s.owner === 'ai'" [style.--i]="i">
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
              @if (s.verdict) {
                <p class="verdicts"><span class="sr-only">Esiti possibili: </span><span class="verdict verdict-ok"><app-review-mark kind="ok" />{{ method.verdicts.ok }}</span><span class="verdict verdict-no"><app-review-mark kind="no" />{{ method.verdicts.no }}</span></p>
              }
              <p class="owner"><span class="owner-mark" aria-hidden="true"></span><span class="sr-only">Chi se ne occupa: </span>{{ method.owners[s.owner] }}</p>
            </li>
          }
        </ol>
        <div class="outputs">
          <p class="outputs-title" id="m-outputs">{{ method.outputsTitle }}</p>
          <ol aria-labelledby="m-outputs">
            @for (s of method.steps; track s.title; let i = $index) {
              <li [style.--i]="i">{{ s.output }}</li>
            }
          </ol>
        </div>
        <h3 class="principles-title" id="m-principles">{{ method.principlesTitle }}</h3>
        <ul class="principles" aria-labelledby="m-principles">
          @for (p of method.principles; track p.title) {
            <li>
              <h4>{{ p.title }}</h4>
              <p>{{ p.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly method = method;
}
