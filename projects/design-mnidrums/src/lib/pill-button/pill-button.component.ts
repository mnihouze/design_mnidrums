import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Look of a {@link PillButtonComponent}. */
export type PillButtonVariant = 'outline' | 'dark' | 'primary' | 'ink' | 'danger';

/**
 * A rounded 44px button (outline, dark outline, gold primary, ink or danger).
 * The label is the projected content.
 *
 * ```html
 * <mni-pill-button variant="primary" (clicked)="save()">{{ t.save }}</mni-pill-button>
 * ```
 */
@Component({
  selector: 'mni-pill-button',
  template: `
    <button
      [attr.type]="type()"
      [class]="'pill ' + variant() + (size() === 'small' ? ' small' : '')"
      [disabled]="disabled()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-pressed]="pressed()"
      (click)="clicked.emit($event)"
    >
      <ng-content />
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    .pill {
      min-height: 44px; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
      gap: 8px; padding: 0 18px; border-radius: 999px; border: 2px solid var(--gold-deep); background: var(--paper);
      color: var(--ink); font: 700 15px Roboto, system-ui, sans-serif; cursor: pointer; width: 100%;
      transition: background 0.15s ease;
    }
    .pill:not(:disabled):hover { background: var(--chip); }
    .pill:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
    .pill:disabled { opacity: 0.45; cursor: default; }
    .small { min-height: 36px; padding: 0 14px; font-size: 14px; }
    .dark { border-color: var(--ink); background: transparent; }
    .primary { min-height: 48px; border: 0; background: var(--gold-deep); box-shadow: 0 2px 0 var(--t-acc-dk); font-size: 16px; }
    .primary:not(:disabled):hover { background: var(--gold); }
    .ink { border-color: var(--ink); background: var(--ink); color: var(--t-on-dk); }
    .ink:not(:disabled):hover { background: var(--t-mid); }
    .danger { border-color: var(--danger); background: var(--danger); color: #fff; }
    .danger:not(:disabled):hover { background: #7f2318; }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class PillButtonComponent {
  readonly variant = input<PillButtonVariant>('outline');
  readonly size = input<'normal' | 'small'>('normal');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  /** Accessible name when the content is only an icon. */
  readonly ariaLabel = input<string | null>(null);
  /** Set for toggle buttons; null leaves aria-pressed out. */
  readonly pressed = input<boolean | null>(null);

  readonly clicked = output<MouseEvent>();
}
