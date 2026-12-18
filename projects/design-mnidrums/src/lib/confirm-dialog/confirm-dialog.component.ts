import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, input, output, viewChild } from '@angular/core';

import { DIALOG_STYLES, openModal } from '../dialog/dialog-styles';

let nextId = 0;

/**
 * Asks the user to confirm an action. A native modal <dialog> that opens when
 * rendered, so show it with `@if`. Esc, the Cancel button and a click on the
 * dark backdrop emit `cancelled`.
 *
 * ```html
 * @if (deleting) {
 *   <mni-confirm-dialog [heading]="t.deleteTitle(name)" [message]="t.deleteText"
 *     [confirmLabel]="t.delete" [cancelLabel]="t.cancel" danger
 *     (confirmed)="remove()" (cancelled)="deleting = false" />
 * }
 * ```
 */
@Component({
  selector: 'mni-confirm-dialog',
  template: `
    <dialog #dialog role="alertdialog" [attr.aria-labelledby]="id + '-title'" [attr.aria-describedby]="message() ? id + '-text' : null"
      (cancel)="onCancel($event)" (click)="onBackdrop($event)">
      <div class="box">
        <h2 [id]="id + '-title'">{{ heading() }}</h2>
        @if (message()) {
          <p class="message" [id]="id + '-text'">{{ message() }}</p>
        }
        <ng-content />
        <div class="buttons">
          <button type="button" class="cancel" (click)="onCancel()">{{ cancelLabel() }}</button>
          <button type="button" class="confirm" [class.danger]="danger()" [disabled]="busy()" (click)="confirmed.emit()">{{ confirmLabel() }}</button>
        </div>
      </div>
    </dialog>
  `,
  styles: DIALOG_STYLES,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ConfirmDialogComponent {
  readonly heading = input.required<string>();
  readonly message = input<string | null>(null);
  readonly confirmLabel = input.required<string>();
  readonly cancelLabel = input.required<string>();
  /** Red confirm button for destructive actions. */
  readonly danger = input(false, { transform: (v: boolean | '') => v !== false });
  /** Disables the confirm button while the app is working. */
  readonly busy = input(false);

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  protected readonly id = `mni-confirm-${nextId++}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => openModal(this.dialog().nativeElement));
  }

  protected onCancel(event?: Event): void {
    event?.preventDefault();
    this.cancelled.emit();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.onCancel();
  }
}
