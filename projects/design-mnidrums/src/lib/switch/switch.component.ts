import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * An on/off switch (role="switch") with its label. `checked` supports
 * two-way binding.
 *
 * ```html
 * <mni-switch [label]="t.published" [(checked)]="published" />
 * ```
 */
@Component({
  selector: 'mni-switch',
  template: `
    <button
      type="button"
      role="switch"
      class="switch"
      [attr.aria-checked]="checked()"
      [attr.aria-label]="labelHidden() ? label() : null"
      [disabled]="disabled()"
      (click)="toggle()"
    >
      <span class="track" aria-hidden="true"></span>
      @if (!labelHidden()) {
        <span class="label">{{ label() }}</span>
      }
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    .switch {
      display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 8px; border: none;
      background: transparent; font: inherit; font-size: 14px; color: var(--ink); cursor: pointer;
    }
    .switch:disabled { opacity: 0.45; cursor: default; }
    .switch:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; border-radius: 13px; }
    .track { position: relative; flex: none; width: 46px; height: 26px; border-radius: 13px; background: var(--t-line); transition: background 0.15s ease; }
    .track::after {
      content: ''; position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%;
      background: var(--ink); transition: left 0.15s ease;
    }
    .switch[aria-checked='true'] .track { background: var(--gold-deep); }
    .switch[aria-checked='true'] .track::after { left: 23px; }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SwitchComponent {
  readonly label = input.required<string>();
  readonly checked = model(false);
  readonly disabled = input(false);
  /** Keep the label for screen readers only (aria-label). */
  readonly labelHidden = input(false);

  protected toggle(): void {
    this.checked.update((on) => !on);
  }
}
