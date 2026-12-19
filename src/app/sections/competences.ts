import { ChangeDetectionStrategy, Component } from '@angular/core';
import { career, competences, stackTimeline, techIcon } from '../content';

// Competenze e stack insieme: ogni area con il suo testo e i suoi strumenti.
// Fondo tinto solo dopo il Percorso (carta), così le sezioni restano alternate.
@Component({
  selector: 'app-competences',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" [class.section-tint]="tinted" id="competenze" aria-labelledby="cp-title">
      <div class="container">
        <header class="section-head">
          <h2 id="cp-title">Competenze e stack</h2>
        </header>
        <ul class="areas">
          @for (c of competences; track c.id) {
            <li class="area" [id]="c.id">
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
              @if (c.tools.length) {
                <ul class="tools" [attr.aria-label]="'Strumenti per ' + c.title">
                  @for (t of c.tools; track t) {
                    <li>@if (techIcon(t); as ic) { <span class="tool-icon" aria-hidden="true" [style.--icon]="'url(/' + ic + ')'"></span> }{{ t }}</li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
        <h3 class="timeline-title" id="cp-timeline">{{ timeline.title }}</h3>
        <p class="timeline-legend" aria-hidden="true">
          <span><span class="tl-swatch tl-now"></span>In uso oggi</span>
          <span><span class="tl-swatch"></span>Esperienza precedente</span>
        </p>
        <div class="timeline">
          <div class="tl-ticks" aria-hidden="true">
            @for (t of ticks; track t.year) { <span class="tl-tick" [style.left.%]="t.at">{{ t.year }}</span> }
          </div>
          <ul aria-labelledby="cp-timeline">
            @for (r of rows; track r.name; let i = $index) {
              <li class="tl-row" [class.tl-current]="r.current" [title]="r.where" [style.--i]="i">
                <span class="tl-name">@if (techIcon(r.name); as ic) { <span class="tool-icon" aria-hidden="true" [style.--icon]="'url(/' + ic + ')'"></span> } @else { <span class="tool-icon tool-icon-none" aria-hidden="true"></span> }{{ r.name }}</span>
                <span class="tl-track" aria-hidden="true"><span class="tl-bar" [style.left.%]="r.left" [style.width.%]="r.width"></span></span>
                <span class="tl-years">{{ r.years }}<span class="sr-only">{{ r.current ? ', in uso oggi' : '' }}. Dove: {{ r.where }}.</span></span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Competences {
  protected readonly tinted = career.items.length > 0;
  protected readonly competences = competences;
  protected readonly techIcon = techIcon;
  protected readonly timeline = stackTimeline;

  // Una colonna per anno, dal primo anno del grafico all'anno in corso (calcolato alla build, come nel footer).
  private readonly last = new Date().getFullYear();
  private readonly span = this.last - stackTimeline.from + 1;
  private readonly at = (year: number) => ((year - stackTimeline.from) / this.span) * 100;

  protected readonly rows = stackTimeline.items.map((i) => {
    const to = i.to ?? this.last;
    return {
      name: i.name,
      where: i.where,
      current: i.to === undefined,
      years: i.to === undefined ? `${i.from} – oggi` : `${i.from} – ${i.to}`,
      left: this.at(i.from),
      width: this.at(to + 1) - this.at(i.from),
    };
  });

  // Etichette dell'asse ogni due anni.
  protected readonly ticks = Array.from({ length: Math.ceil(this.span / 2) }, (_, k) => {
    const year = stackTimeline.from + k * 2;
    return { year, at: this.at(year) };
  });
}
