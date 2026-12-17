import { ChangeDetectionStrategy, Component } from '@angular/core';
import { principles } from '../content';

@Component({
  selector: 'app-principles',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-dark" id="approccio" aria-labelledby="pr-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Approccio</p>
          <h2 id="pr-title">{{ principles.title }}</h2>
          <p>{{ principles.text }}</p>
        </header>
        <ol class="principles">
          @for (p of principles.items; track p.title; let i = $index) {
            <li>
              <span class="principle-n" aria-hidden="true">0{{ i + 1 }}</span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Principles {
  protected readonly principles = principles;
}
