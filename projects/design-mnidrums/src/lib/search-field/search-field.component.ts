import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * A rounded search box with a magnifier icon. `value` supports two-way
 * binding and changes on every keystroke; filtering is up to the app.
 *
 * ```html
 * <mni-search-field [label]="t.search" [placeholder]="t.search" [(value)]="query" />
 * ```
 */
@Component({
  selector: 'mni-search-field',
  template: `
    <label class="search">
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>
      <input type="search" [value]="value()" [attr.placeholder]="placeholder()" [attr.aria-label]="label()"
        (input)="value.set($any($event.target).value)" />
    </label>
  `,
  styles: `
    :host { display: block; width: 340px; max-width: 100%; }
    .search {
      display: flex; align-items: center; gap: 10px; width: 100%; min-height: 36px; box-sizing: border-box; padding: 0 14px;
      border: 2px solid var(--gold-deep); border-radius: 999px; background: var(--paper);
    }
    .search:focus-within { outline: 3px solid var(--gold); outline-offset: 2px; }
    svg { flex: none; fill: none; stroke: var(--ink-soft); stroke-width: 2; stroke-linecap: round; }
    input { flex: 1; min-width: 0; min-height: 32px; border: 0; background: transparent; font: 14px Roboto, system-ui, sans-serif; color: var(--ink); outline: none; }
    @media (max-width: 720px) { :host { width: 100%; } }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SearchFieldComponent {
  /** Accessible name of the field. */
  readonly label = input.required<string>();
  readonly placeholder = input<string | null>(null);
  readonly value = model('');
}
