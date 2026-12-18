import { ChangeDetectionStrategy, Component } from '@angular/core';
import { featuredProjects, profile, projects, techIcon } from '../content';

// Il progetto più recente in un riquadro largo con la copertina a lato, i successivi affiancati sotto con la copertina in alto;
// i precedenti in una griglia compatta. Copertina nel colore del progetto con la sua icona (decorativa, il nome è scritto sotto),
// poi nome, anni e ambito, descrizione, ruolo, stack (con le icone delle tecnologie) e temi.
@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-tint" id="progetti" aria-labelledby="p-title">
      <div class="container">
        <header class="section-head section-head-split">
          <h2 id="p-title">Progetti selezionati</h2>
          <p>Esperienze e progetti completi su <a class="link" [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (si apre in una nuova scheda)</span></a>.</p>
        </header>
        <ul class="projects">
          @for (p of featured; track p.title; let first = $first; let i = $index) {
            <li class="project" [class.project-lead]="first" [style.--i]="i" [style.--brand]="p.color">
              <div class="project-cover">
                @if (p.icon) {
                  <img class="project-icon" [src]="p.icon" alt="" width="72" height="72" loading="lazy" />
                }
              </div>
              <div class="project-body">
                <div class="project-intro">
                  <h3>
                    @if (p.url) {
                      <a [href]="p.url" target="_blank" rel="noopener">{{ p.title }}<span class="sr-only"> (si apre in una nuova scheda)</span></a>
                    } @else { {{ p.title }} }
                  </h3>
                  <p class="project-meta"><span class="years">{{ p.years }}</span><span aria-hidden="true"> · </span><span class="sr-only">, </span>{{ p.area }}</p>
                  <p class="project-text">{{ p.text }}</p>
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
                  @if (p.topics.length) { <div><dt>Temi</dt><dd>{{ p.topics.join(' · ') }}</dd></div> }
                </dl>
              </div>
            </li>
          }
        </ul>
        @if (older.length) {
          <h3 class="projects-subhead" id="p-older">Progetti precedenti</h3>
          <ul class="older" aria-labelledby="p-older">
            @for (p of older; track p.title) {
              <li>
                <p class="years">{{ p.years }}</p>
                <p class="older-name">
                  @if (p.url) {
                    <a [href]="p.url" target="_blank" rel="noopener">{{ p.title }}<span class="sr-only"> (si apre in una nuova scheda)</span></a>
                  } @else { {{ p.title }} }
                </p>
                <p class="older-area">{{ p.area }}</p>
              </li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly profile = profile;
  protected readonly techIcon = techIcon;
  // I progetti più recenti per intero, i precedenti in breve (anni, nome, ambito).
  protected readonly featured = projects.slice(0, featuredProjects);
  protected readonly older = projects.slice(featuredProjects);
}
