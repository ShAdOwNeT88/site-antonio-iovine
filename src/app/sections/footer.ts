import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../content';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <img class="footer-mark" src="logo.svg" alt="" width="28" height="18" />
        <p>
          @for (part of parts; track part.text; let first = $first) {@if (!first) {<span class="sep" aria-hidden="true">·</span>&ngsp;}<span [class.nowrap]="!part.pieces" class="part">@if (part.pieces) {@for (pc of part.pieces; track pc; let last = $last) {<span class="nowrap piece">{{ pc }}</span>@if (!last) {<span class="piece-sep" aria-hidden="true">&ngsp;·&ngsp;</span>}}} @else {{{ part.text }}}</span>&ngsp;}
        </p>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  // Sotto i 960px le voci vanno una per riga e i separatori spariscono: nessun "·" resta isolato a inizio o fine riga.
  // Su telefono anche le parti del ruolo vanno una per riga. Il ruolo è una voce sola
  // che va a capo solo tra le sue parti ("Backend & Mobile" resta unito); le altre restano intere.
  protected readonly parts: { text: string; pieces?: string[] }[] = [
    { text: `© ${this.year} ${profile.name}` },
    { text: profile.role, pieces: profile.role.split(' · ') },
    { text: profile.location },
    ...(profile.vatNumber ? [{ text: `P.IVA ${profile.vatNumber}` }] : []),
  ];
}
