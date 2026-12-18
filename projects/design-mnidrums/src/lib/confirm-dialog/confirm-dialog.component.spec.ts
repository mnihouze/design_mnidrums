import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ConfirmDialogComponent } from './confirm-dialog.component';

@Component({
  imports: [ConfirmDialogComponent],
  template: `
    <mni-confirm-dialog heading="Delete “Rock 1”?" message="This cannot be undone." confirmLabel="Delete"
      cancelLabel="Cancel" danger [busy]="busy()" (confirmed)="confirmed = confirmed + 1" (cancelled)="cancelled = cancelled + 1" />
  `,
})
class HostComponent {
  readonly busy = signal(false);
  confirmed = 0;
  cancelled = 0;
}

describe('ConfirmDialogComponent', () => {
  async function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector('dialog')!;
    const [cancel, confirm] = Array.from(el.querySelectorAll<HTMLButtonElement>('.buttons button'));
    return { fixture, el, dialog, cancel, confirm };
  }

  it('opens with the texts it was given and labels itself', async () => {
    const { el, dialog, confirm } = await setup();
    expect(dialog.open).toBe(true);
    expect(dialog.getAttribute('role')).toBe('alertdialog');
    const title = el.querySelector('h2')!;
    expect(title.textContent).toBe('Delete “Rock 1”?');
    expect(dialog.getAttribute('aria-labelledby')).toBe(title.id);
    expect(el.querySelector('.message')?.textContent).toBe('This cannot be undone.');
    expect(confirm.textContent).toBe('Delete');
    expect(confirm.classList).toContain('danger');
  });

  it('emits confirmed and cancelled', async () => {
    const { fixture, dialog, cancel, confirm } = await setup();
    confirm.click();
    cancel.click();
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(fixture.componentInstance.confirmed).toBe(1);
    expect(fixture.componentInstance.cancelled).toBe(3);
  });

  it('disables confirm while busy', async () => {
    const { fixture, confirm } = await setup();
    fixture.componentInstance.busy.set(true);
    fixture.detectChanges();
    expect(confirm.disabled).toBe(true);
  });
});
