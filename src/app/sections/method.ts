import { ChangeDetectionStrategy, Component } from '@angular/core';
import { method, principles } from '../content';

// Le quattro fasi, con chi decide o produce in ciascuna, accanto all'estratto reale del CLAUDE.md del sito.
@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
              </li>
            }
          </ol>
          <figure class="spec">
            <figcaption>{{ method.specCaption }}</figcaption>
            <pre tabindex="0"><code>@for (l of lines; track $index) {<span class="ln" [class.quoted]="l.quoted">{{ l.text }}</span>{{ nl }}}</code></pre>
            <p class="spec-legend"><span class="swatch" aria-hidden="true"></span>Evidenziate: le regole citate nei principi.</p>
          </figure>
        </div>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly method = method;
  protected readonly nl = '\n';
  // Le righe citate nei principi sono evidenziate: ogni affermazione ha accanto la sua prova.
  protected readonly lines = method.spec.split('\n').map((text) => ({
    text,
    quoted: principles.items.some((p) => text.includes(p.rule)),
  }));
}
