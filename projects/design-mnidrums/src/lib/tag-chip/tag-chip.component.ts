import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * A toggle chip for tags and filters (e.g. a level or a category). Clicking
 * flips `selected`, which supports two-way binding.
 *
 * ```html
 * <mni-tag-chip [label]="t.beginner" [(selected)]="beginner" />
 * ```
 */
@Component({
  selector: 'mni-tag-chip',
  template: `
    <button
      type="button"
      class="chip"
      [class.on]="selected()"
      [attr.aria-pressed]="selected()"
      [disabled]="disabled()"
      (click)="toggle()"
    >
      @if (selected()) {
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      }
      <span>{{ label() }}</span>
      @if (count() !== null) {
        <span class="n">{{ count() }}</span>
      }
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    .chip {
      min-height: 36px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px;
      padding: 0 14px; border-radius: 999px; border: 2px solid var(--t-acc); background: var(--t-card);
      color: var(--t-text); font: 500 14px Roboto, system-ui, sans-serif; cursor: pointer;
    }
    .chip.on { background: var(--t-acc); border-color: var(--t-dark); color: var(--t-on-acc); font-weight: 700; }
    .chip:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
    .chip:disabled { opacity: 0.45; cursor: default; }
    svg { fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
    .n { font-size: 12px; font-weight: 700; opacity: 0.75; }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class TagChipComponent {
  readonly label = input.required<string>();
  readonly selected = model(false);
  readonly disabled = input(false);
  /** Optional number shown after the label (how many items have this tag). */
  readonly count = input<number | null>(null);

  protected toggle(): void {
    this.selected.update((on) => !on);
  }
}
