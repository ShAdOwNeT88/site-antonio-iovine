import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { profile, projects, techIcon } from '../content';

// I progetti nello stesso linguaggio dei Servizi: una scheda morbida con il progetto scelto in grande, l'illustrazione
// (decorativa) a sinistra e i dettagli a destra, e sotto le schede per passare agli altri (tab, con le frecce da
// tastiera). L'illustrazione, nella tinta tenue del colore del progetto, è un'orbita: l'icona dell'app al centro e le
// tecnologie dello stack che le girano attorno.
@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `
    <section class="section section-tint section-projects" id="progetti" aria-labelledby="p-title">
      <div class="container">
        <header class="section-head section-head-split">
          <h2 id="p-title">Progetti selezionati</h2>
          <p>Esperienze e progetti completi su <a class="link" [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (si apre in una nuova scheda)</span></a>.</p>
        </header>

        <div class="sw" [style.--n]="projects.length">
          <div class="sw-art" aria-hidden="true">
            @for (p of projects; track p.title; let i = $index) {
              <div class="pj pj-art" [class.on]="i === active()" [style.--brand]="p.color || null">
                <ng-container *ngTemplateOutlet="illustration; context: { $implicit: p, i }"></ng-container>
              </div>
            }
          </div>
          <div class="sw-panels">
            @for (p of projects; track p.title; let i = $index) {
              <div class="sw-panel" role="tabpanel" tabindex="0" [id]="'pj-panel-' + i" [attr.aria-labelledby]="'pj-tab-' + i" [class.on]="i === active()">
                <h3 class="sw-title">{{ p.title }}</h3>
                <div class="pj-intro">
                  <p class="pj-meta"><span class="years">{{ p.years }}</span><span aria-hidden="true"> · </span><span class="sr-only">, </span>{{ p.area }}</p>
                  <p class="pj-text">{{ p.text }}</p>
                  @if (p.results?.length) {
                    <ul class="results">@for (r of p.results; track r) { <li>{{ r }}</li> }</ul>
                  }
                </div>
                <dl class="facts">
                  @if (p.role) { <div><dt>Ruolo</dt><dd>{{ p.role }}</dd></div> }
                  @if (p.stack.length) {
                    <div><dt>Stack</dt><dd><ul class="tools">
                      @for (t of p.stack; track t) {
                        <li>@if (techIcon(t); as ic) { <span class="tool-icon" aria-hidden="true" [style.--icon]="'url(/' + ic + ')'"></span> }{{ t }}</li>
                      }
                    </ul></dd></div>
                  }
                  @if (p.topics.length) { <div><dt>Temi</dt><dd>{{ p.topics.join(', ') }}</dd></div> }
                  @if (p.url) {
                    <div><dt>Sito</dt><dd><a class="link" [href]="p.url" target="_blank" rel="noopener">{{ host(p.url) }}<span class="sr-only"> (si apre in una nuova scheda)</span></a></dd></div>
                  }
                </dl>
              </div>
            }
          </div>
          <div class="sw-tabs" role="tablist" aria-labelledby="p-title" (keydown)="onTabKey($event)">
            @for (p of projects; track p.title; let i = $index) {
              <button
                type="button"
                role="tab"
                class="pj sw-tab"
                [id]="'pj-tab-' + i"
                [attr.aria-selected]="i === active()"
                [attr.aria-controls]="'pj-panel-' + i"
                [tabIndex]="i === active() ? 0 : -1"
                [style.--brand]="p.color || null"
                (click)="active.set(i)"
              >
                <ng-container *ngTemplateOutlet="icon; context: { $implicit: p, size: 44 }"></ng-container>
                <span class="sw-tab-name">{{ p.title }}</span>
                <span class="sw-tab-years">{{ p.years }}</span>
              </button>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- L'icona dell'app (decorativa: il nome è scritto accanto); senza icona, l'iniziale sul colore del progetto. -->
    <ng-template #icon let-p let-size="size">
      @if (p.icon) {
        <img class="pj-icon" [src]="p.icon" alt="" [width]="size" [height]="size" loading="lazy" />
      } @else {
        <span class="pj-icon pj-initial" aria-hidden="true">{{ p.title[0] }}</span>
      }
    </ng-template>

    <!-- L'illustrazione, sempre dentro un contenitore aria-hidden: due anelli con le tecnologie e l'icona al centro. -->
    <ng-template #illustration let-p let-i="i">
      @for (ring of orbits[i]; track $index; let r = $index) {
        <span class="orbit" [class.orbit-outer]="r === 1" [style.--count]="ring.length">
          @for (t of ring; track t.name; let k = $index) {
            <span class="orbit-slot" [style.--k]="k">
              <span class="orbit-chip" [style.--j]="k + r * 3"><span class="tool-icon" [style.--icon]="'url(/' + t.icon + ')'"></span></span>
            </span>
          }
        </span>
      }
      <span class="pj-app"><ng-container *ngTemplateOutlet="icon; context: { $implicit: p, size: 112 }"></ng-container></span>
    </ng-template>
  `,
})
export class Projects {
  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly techIcon = techIcon;
  // Il progetto scelto: all'inizio il più recente.
  protected readonly active = signal(0);

  // Le tecnologie che hanno un'icona, metà sull'anello interno e metà su quello esterno.
  protected readonly orbits = projects.map((p) => {
    const tech = p.stack.flatMap((name) => {
      const icon = techIcon(name);
      return icon ? [{ name, icon }] : [];
    });
    const half = Math.ceil(tech.length / 2);
    return [tech.slice(0, half), tech.slice(half)];
  });

  // Le schede: frecce, Home e Fine spostano la scelta e il focus (attivazione automatica).
  protected onTabKey(e: KeyboardEvent): void {
    const n = this.projects.length;
    const moves: Record<string, number> = {
      ArrowRight: (this.active() + 1) % n,
      ArrowDown: (this.active() + 1) % n,
      ArrowLeft: (this.active() - 1 + n) % n,
      ArrowUp: (this.active() - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    this.active.set(next);
    (e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }

  protected host(url: string): string {
    return new URL(url).hostname.replace(/^www\./, '');
  }
}
