import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../content';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <span>© {{ year }} {{ profile.name }} · {{ profile.role }} · {{ profile.location }}@if (profile.vatNumber) { · P.IVA {{ profile.vatNumber }} }</span>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
