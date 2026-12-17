import { ChangeDetectionStrategy, Component } from '@angular/core';
import { method } from '../content';

@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="metodo" aria-labelledby="m-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Come lavoro</p>
          <h2 id="m-title">Dal requisito alla produzione, con un criterio chiaro</h2>
        </header>
        <ol class="steps">
          @for (s of method.steps; track s.title; let i = $index) {
            <li>
              <span class="step-n" aria-hidden="true">{{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly method = method;
}
