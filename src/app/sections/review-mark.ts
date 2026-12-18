import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Segno di revisione: spunta (approvato) o croce (scartato). Decorativo: il testo accanto porta il significato.
@Component({
  selector: 'app-review-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'mark', '[class.mark-ok]': 'kind() === "ok"', '[class.mark-no]': 'kind() === "no"' },
  template: `
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
         stroke-width="2.2" stroke-linecap="square">
      @if (kind() === 'ok') { <path d="M3 8.5l3.2 3.2L13 4.8" /> } @else { <path d="M4 4l8 8M12 4l-8 8" /> }
    </svg>
  `,
})
export class ReviewMark {
  readonly kind = input.required<'ok' | 'no'>();
}
