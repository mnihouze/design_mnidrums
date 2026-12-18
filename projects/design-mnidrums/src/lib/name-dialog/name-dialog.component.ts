import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, input, model, output, viewChild } from '@angular/core';

import { DIALOG_STYLES, openModal } from '../dialog/dialog-styles';

let nextId = 0;

/**
 * Asks for a name (new tag, book, group, rename…). A native modal <dialog>
 * that opens when rendered, so show it with `@if`. `value` supports two-way
 * binding; Save (or Enter) emits `saved` with the trimmed name and is disabled
 * while it is empty. Esc, Cancel and the backdrop emit `cancelled`.
 *
 * ```html
 * @if (naming) {
 *   <mni-name-dialog [heading]="t.newTag" [label]="t.tagName" [confirmLabel]="t.save"
 *     [cancelLabel]="t.cancel" [(value)]="draft" (saved)="create($event)" (cancelled)="naming = false" />
 * }
 * ```
 */
@Component({
  selector: 'mni-name-dialog',
  template: `
    <dialog #dialog [attr.aria-labelledby]="id + '-title'" (cancel)="onCancel($event)" (click)="onBackdrop($event)">
      <form class="box" (submit)="onSubmit($event)">
        <h2 [id]="id + '-title'">{{ heading() }}</h2>
        @if (message()) {
          <p class="message">{{ message() }}</p>
        }
        <label class="field">
          <span class="label">{{ label() }}</span>
          <input #field type="text" [value]="value()" [attr.maxlength]="maxLength()" [attr.placeholder]="placeholder()"
            [attr.aria-invalid]="error() ? true : null" [attr.aria-describedby]="error() ? id + '-error' : null"
            autocomplete="off" (input)="value.set($any($event.target).value)" />
        </label>
        @if (error()) {
          <p class="error" [id]="id + '-error'" role="alert">{{ error() }}</p>
        }
        <div class="buttons">
          <button type="button" class="cancel" (click)="onCancel()">{{ cancelLabel() }}</button>
          <button type="submit" class="confirm" [disabled]="!canSave()">{{ confirmLabel() }}</button>
        </div>
      </form>
    </dialog>
  `,
  styles: [
    DIALOG_STYLES,
    `
      .field { display: flex; flex-direction: column; gap: 6px; }
      .label { font-size: 12px; letter-spacing: 1.5px; font-weight: 700; color: var(--ink-muted); text-transform: uppercase; }
      input {
        height: 44px; box-sizing: border-box; border-radius: 10px; border: 1.5px solid var(--gold-deep); background: #fff;
        padding: 0 12px; font: inherit; font-size: 15px; color: var(--ink);
      }
      input:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
      .error { margin: 0; font-size: 14px; color: var(--danger); }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class NameDialogComponent {
  readonly heading = input.required<string>();
  readonly label = input.required<string>();
  readonly confirmLabel = input.required<string>();
  readonly cancelLabel = input.required<string>();
  readonly message = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly maxLength = input(80);
  /** A message from the app (e.g. "That name is taken"). */
  readonly error = input<string | null>(null);
  /** Disables Save while the app is working. */
  readonly busy = input(false);
  readonly value = model('');

  readonly saved = output<string>();
  readonly cancelled = output<void>();

  protected readonly id = `mni-name-${nextId++}`;
  protected readonly canSave = computed(() => !this.busy() && this.value().trim().length > 0);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  constructor() {
    afterNextRender(() => {
      openModal(this.dialog().nativeElement);
      const field = this.field().nativeElement;
      field.focus();
      field.select();
    });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (this.canSave()) this.saved.emit(this.value().trim());
  }

  protected onCancel(event?: Event): void {
    event?.preventDefault();
    this.cancelled.emit();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.onCancel();
  }
}
