import { ChangeDetectionStrategy, Component } from '@angular/core';
import { principles } from '../content';
import { ReviewMark } from './review-mark';

type Part = { text: string; code: boolean };

// Le parti tra backtick della regola diventano <code>: il testo resta identico a quello del CLAUDE.md.
function codeSpans(text: string): Part[] {
  return text.split('`').map((part, i) => ({ text: part, code: i % 2 === 1 })).filter((p) => p.text);
}

// Ogni principio ha accanto, come prova, una regola reale del CLAUDE.md di questo sito.
@Component({
  selector: 'app-principles',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReviewMark],
  template: `
    <section class="section" id="principi" aria-labelledby="pr-title">
      <div class="container">
        <header class="section-head">
          <h2 id="pr-title">{{ principles.title }}</h2>
          <p>{{ principles.text }}</p>
        </header>
        <ul class="rows">
          @for (p of items; track p.title) {
            <li class="row">
              <div class="row-main">
                <h3>{{ p.title }}</h3>
                <p>{{ p.text }}</p>
              </div>
              <p class="note note-ok"><app-review-mark kind="ok" /><strong>Regola nel CLAUDE.md</strong>&ngsp;<span>@for (r of p.rule; track $index) {@if (r.code) {<code>{{ r.text }}</code>} @else {<span>{{ r.text }}</span>}}</span></p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Principles {
  protected readonly principles = principles;
  protected readonly items = principles.items.map((p) => ({ ...p, rule: codeSpans(p.rule) }));
}
