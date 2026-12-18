import { ChangeDetectionStrategy, Component, input } from '@angular/core';

let nextId = 0;

/**
 * A paper card with a gold border (variant "card"), or a plain titled block
 * inside one (variant "section"). Optional heading and subtitle; buttons placed
 * with the `mniCardActions` attribute go to the right of the heading.
 *
 * ```html
 * <mni-card [heading]="t.students" [subtitle]="t.studentsHint">
 *   <mni-pill-button mniCardActions (clicked)="add()">{{ t.add }}</mni-pill-button>
 *   …
 * </mni-card>
 * ```
 */
@Component({
  selector: 'mni-card',
  template: `
    <section [class]="variant()" [attr.aria-labelledby]="heading() ? headingId : null">
      @if (heading()) {
        <header class="head">
          <div class="titles">
            @if (headingLevel() === 3) {
              <h3 [id]="headingId">{{ heading() }}</h3>
            } @else {
              <h2 [id]="headingId">{{ heading() }}</h2>
            }
            @if (subtitle()) {
              <p class="subtitle">{{ subtitle() }}</p>
            }
          </div>
          <div class="actions"><ng-content select="[mniCardActions]" /></div>
        </header>
      }
      <ng-content />
    </section>
  `,
  styles: `
    :host { display: block; min-width: 0; }
    section { display: flex; flex-direction: column; gap: 14px; min-width: 0; color: var(--ink); }
    .card {
      background: var(--paper); border: 2px solid var(--gold-deep); border-radius: 22px; padding: 24px;
      box-shadow: 0 8px 24px rgba(42, 26, 18, 0.1);
    }
    .section { padding: 0; }
    .head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px; }
    .titles { min-width: 0; }
    h2, h3 { margin: 0; font-family: var(--font-heading); color: var(--ink); letter-spacing: 0; overflow-wrap: anywhere; }
    h2 { font-weight: 600; font-size: 24px; }
    h3 { font-weight: 600; font-size: 19px; }
    .subtitle { margin: 4px 0 0; font-size: 14px; line-height: 1.5; color: var(--ink-soft); }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .actions:empty { display: none; }
    @media (max-width: 720px) { .card { padding: 20px; border-radius: 20px; } }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CardComponent {
  readonly heading = input<string | null>(null);
  readonly subtitle = input<string | null>(null);
  readonly headingLevel = input<2 | 3>(2);
  readonly variant = input<'card' | 'section'>('card');

  protected readonly headingId = `mni-card-${nextId++}`;
}
