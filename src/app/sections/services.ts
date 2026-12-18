import { ChangeDetectionStrategy, Component } from '@angular/core';
import { services, servicesBand, servicesCta, techIcon } from '../content';
import { Glyph } from './glyph';

// I servizi in un bento su fondo grigio: tre schede in alto, due larghe sotto. Ogni scheda apre con un'illustrazione
// animata (decorativa, aria-hidden) che mostra il servizio, poi titolo, per chi è e cosa faccio. Le illustrazioni
// partono quando il bento entra nello schermo (classe "in" da reveal.ts) e girano in ciclo; ferme, mostrano il risultato
// finale. Colori solo dalla palette: azione, inchiostro e le loro tinte. La sezione chiude con la fascia dell'invito.
@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Glyph],
  template: `
    <section class="section section-tint section-services" id="servizi" aria-labelledby="s-title">
      <div class="container">
        <h2 id="s-title" class="services-title">Servizi</h2>
        <ul class="bento">
          @for (s of cards; track s.title; let i = $index) {
            <li class="bento-card" [class.bento-wide]="i >= 3" [style.--i]="i">
              <div [class]="'art art-' + s.art.kind" aria-hidden="true">
                @switch (s.art.kind) {
                  @case ('stack') {
                    <div class="art-track">
                      <div class="art-track-inner">
                        @for (t of s.loop; track $index) {
                          <span class="art-tile hue" [style.--c]="t.c"><span class="art-glyph" [style.--icon]="t.icon"></span></span>
                        }
                      </div>
                    </div>
                    <span class="art-app"><span class="art-glyph" [style.--icon]="s.mainIcon"></span></span>
                  }
                  @case ('migrate') {
                    <p class="art-status"><span class="art-live"></span>{{ s.art.status }}</p>
                    <ol class="art-parts">
                      @for (p of s.art.items; track p; let j = $index) {
                        <li class="hue" [style.--c]="hue(j)">
                          <svg appGlyph="file"></svg>
                          <span class="art-part-name">{{ p }}</span>
                          <span class="art-lang"><span class="art-lang-from">{{ s.art.from }}</span><span class="art-lang-to">{{ s.art.to }}</span></span>
                          <span class="art-done"><svg appGlyph="check"></svg></span>
                        </li>
                      }
                    </ol>
                  }
                  @case ('launch') {
                    <span class="art-press">
                      <span class="art-button"><svg appGlyph="rocket"></svg>{{ s.art.action }}</span>
                      <svg class="art-cursor" appGlyph="pointer"></svg>
                    </span>
                    <ul class="art-platforms">
                      @for (p of s.icons; track p.name; let j = $index) {
                        <li class="hue" [style.--c]="hue(j + 1)"><span class="art-glyph" [style.--icon]="p.icon"></span>{{ p.name }}<svg appGlyph="check"></svg></li>
                      }
                    </ul>
                  }
                  @case ('docs') {
                    <span class="art-arc"></span>
                    @for (d of s.art.items; track d; let j = $index) {
                      <span class="art-doc hue" [style.--j]="j" [style.--c]="hue(j)"><svg appGlyph="file"></svg>{{ d }}</span>
                    }
                    <div class="art-chat">
                      <p class="art-q">{{ s.art.question }}</p>
                      <p class="art-a"><span class="art-dots"><span></span><span></span><span></span></span><span class="art-a-text">{{ s.art.answer }}</span></p>
                      <p class="art-refs">
                        <span class="art-ref hue" [style.--c]="hue(2)"><svg appGlyph="file"></svg>{{ s.art.source }}</span>
                        <span class="art-ref hue" [style.--c]="hue(3)"><svg appGlyph="lock"></svg>{{ s.art.access }}</span>
                      </p>
                    </div>
                  }
                  @case ('team') {
                    <div class="art-net">
                      <svg class="art-lines" viewBox="0 0 520 200" preserveAspectRatio="none">
                        @for (d of paths; track d) { <path class="art-line" [attr.d]="d" /> }
                        @for (d of paths; track d; let j = $index) { <path class="art-flow" [attr.d]="d" pathLength="100" [style.--j]="j" [style.--c]="j < 4 ? hue(j) : null" /> }
                        <circle class="art-end" cx="260" cy="10" r="4" />
                        <circle class="art-end" cx="260" cy="190" r="4" />
                      </svg>
                      @for (n of s.art.items; track n; let j = $index) {
                        <span class="art-node hue" [style.--j]="j" [style.--c]="hue(j)">{{ n }}</span>
                      }
                      <span class="art-hub"><svg appGlyph="users"></svg></span>
                    </div>
                  }
                }
              </div>
              <div class="bento-body">
                <h3>{{ s.title }}</h3>
                <p class="service-for"><span class="sr-only">Per: </span>{{ s.for }}</p>
                <p class="service-text">{{ s.text }}</p>
              </div>
            </li>
          }
        </ul>
      </div>
      <div class="cta-band">
        <div class="container cta-band-inner">
          <p class="cta-band-title">{{ band.title }}</p>
          <p class="cta-band-text">{{ band.text }}</p>
          <a class="btn btn-primary" href="#contatti">{{ servicesCta }}</a>
        </div>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly servicesCta = servicesCta;
  // I quattro colori delle illustrazioni (--art-1…4 in styles.scss, uno per palette), assegnati a giro.
  protected hue(j: number): string {
    return `var(--art-${(j % 4) + 1})`;
  }
  protected readonly band = servicesBand;
  // Le icone delle tecnologie come valore per la maschera CSS; il nastro dello stack è ripetuto due volte, così lo
  // scorrimento torna all'inizio senza salti.
  protected readonly cards = services.map((s) => {
    const url = (name?: string) => (name && techIcon(name) ? `url(/${techIcon(name)})` : '');
    const tiles = s.art.kind === 'stack' ? s.art.items.map((name, j) => ({ icon: url(name), c: this.hue(j) })) : [];
    return {
      ...s,
      loop: [...tiles, ...tiles],
      mainIcon: url(s.art.main),
      icons: s.art.kind === 'launch' ? s.art.items.map((name) => ({ name, icon: url(name) })) : [],
    };
  });
  // Collegamenti dell'illustrazione del team (viewBox 520×200): le due voci a sinistra entrano nel team, le due a destra
  // ne escono, più un filo che arriva dall'alto e uno che esce in basso.
  protected readonly paths = [
    'M128 50H150Q160 50 160 60V82Q160 92 170 92H222',
    'M128 150H150Q160 150 160 140V118Q160 108 170 108H222',
    'M298 92H350Q360 92 360 82V60Q360 50 370 50H392',
    'M298 108H350Q360 108 360 118V140Q360 150 370 150H392',
    'M260 14V58',
    'M260 142V186',
  ];
}
