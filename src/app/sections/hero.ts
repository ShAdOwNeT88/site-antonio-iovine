import { ChangeDetectionStrategy, Component } from '@angular/core';
import { clients, hero, method, stats, whatsappUrl } from '../content';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" id="top">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow">{{ hero.eyebrow }}</p>
          <h1>{{ hero.title }} <span class="gradient-text">{{ hero.highlight }}</span></h1>
          <p class="lead">{{ hero.text }}</p>
          <div class="actions">
            <a class="btn" [href]="whatsappUrl" target="_blank" rel="noopener">Contattami su WhatsApp</a>
            <a class="btn btn-ghost" href="#approccio">Il mio approccio</a>
          </div>
        </div>
        <figure class="code-window" aria-label="Esempio di specifica per agenti AI">
          <div class="code-bar" aria-hidden="true"><i></i><i></i><i></i><span>CLAUDE.md</span></div>
          <pre><code>{{ method.snippet }}</code></pre>
        </figure>
      </div>
      <ul class="container stats">
        @for (s of stats; track s.label) {
          <li><strong>{{ s.value }}</strong><span>{{ s.label }}</span></li>
        }
      </ul>
      <div class="container clients">
        <p>Hanno lavorato con me</p>
        <ul>
          @for (c of clients; track c.name) {
            <li>
              @if (c.logo) { <img [src]="c.logo" [alt]="c.showName ? '' : c.name" height="36" loading="lazy" />@if (c.showName) { <span>{{ c.name }}</span> } }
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
  protected readonly stats = stats;
  protected readonly clients = clients;
  protected readonly method = method;
  protected readonly whatsappUrl = whatsappUrl;
}
