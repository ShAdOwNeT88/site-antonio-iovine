import { ChangeDetectionStrategy, Component } from '@angular/core';
import { hero, method, principles } from '../content';
import { ReviewMark } from './review-mark';

// Le quattro fasi, con chi decide o produce in ciascuna, accanto all'estratto reale del CLAUDE.md del sito.
@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReviewMark],
  template: `
    <section class="section section-tint" id="metodo" aria-labelledby="m-title">
      <div class="container">
        <header class="section-head">
          <h2 id="m-title">{{ method.title }}</h2>
        </header>
        <div class="method">
          <ol class="steps">
            @for (s of method.steps; track s.title) {
              <li class="step" [class.step-ai]="s.owner === 'Agente AI'">
                <h3>{{ s.title }}</h3>
                <p class="owner"><span class="sr-only">Chi se ne occupa: </span>{{ s.owner }}</p>
                <p>{{ s.text }}</p>
                @if (s.verdict) {
                  <p class="verdicts"><span class="verdict verdict-ok"><app-review-mark kind="ok" />{{ hero.approvedNote.label }}</span><span class="verdict verdict-no"><app-review-mark kind="no" />{{ hero.rejectedNote.label }}</span></p>
                }
              </li>
            }
          </ol>
          <figure class="spec">
            <figcaption>{{ method.specCaption }}</figcaption>
            <p class="spec-intro">{{ method.specIntro }}</p>
            <ul class="spec-rules">
              @for (l of quoted; track $index) {
                <li><code>{{ l.text }}</code><span class="ref">Principio: {{ l.principle }}</span></li>
              }
            </ul>
            <details class="spec-full">
              <summary>{{ method.specFullLabel }}</summary>
              <pre><code>@for (l of lines; track $index) {@if (l.principle) {<span class="ln quoted">{{ l.text }}</span>} @else {<span class="ln">{{ l.text }}</span>{{ nl }}}}</code></pre>
              <p class="spec-legend"><span class="swatch" aria-hidden="true"></span>Evidenziate: le regole citate accanto ai principi.</p>
            </details>
          </figure>
        </div>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly method = method;
  protected readonly hero = hero;
  protected readonly nl = '\n';
  // Le righe citate nei principi sono evidenziate e portano il titolo del principio che dimostrano.
  // Una riga evidenziata è un blocco: il suo a capo è già nel layout, quindi niente `nl` dopo.
  protected readonly lines = method.spec.split('\n').map((text) => ({
    text,
    principle: principles.items.find((p) => !p.source && text.includes(p.rule))?.title,
  }));
  // Di base si vedono solo le righe citate, nell'ordine dei principi; l'estratto completo è in un blocco apribile
  // e lì l'evidenziazione basta: il principio è già scritto accanto a ogni regola qui sopra.
  protected readonly quoted = principles.items
    .map((p) => this.lines.find((l) => l.principle === p.title))
    .filter((l): l is (typeof this.lines)[number] => !!l);
}
