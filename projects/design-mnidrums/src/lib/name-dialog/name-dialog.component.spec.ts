import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { NameDialogComponent } from './name-dialog.component';

@Component({
  imports: [NameDialogComponent],
  template: `
    <mni-name-dialog heading="New tag" label="Name" confirmLabel="Save" cancelLabel="Cancel" [error]="error()"
      [(value)]="name" (saved)="saved.push($event)" (cancelled)="cancelled = cancelled + 1" />
  `,
})
class HostComponent {
  readonly name = signal('');
  readonly error = signal<string | null>(null);
  readonly saved: string[] = [];
  cancelled = 0;
}

describe('NameDialogComponent', () => {
  async function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      el,
      dialog: el.querySelector('dialog')!,
      form: el.querySelector('form')!,
      input: el.querySelector('input')!,
      save: el.querySelector<HTMLButtonElement>('button[type="submit"]')!,
      cancel: el.querySelector<HTMLButtonElement>('button.cancel')!,
    };
  }

  it('opens with the field focused and Save disabled while empty', async () => {
    const { el, dialog, input, save } = await setup();
    expect(dialog.open).toBe(true);
    expect(el.querySelector('h2')?.textContent).toBe('New tag');
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute('maxlength')).toBe('80');
    expect(save.disabled).toBe(true);
  });

  it('updates value as the user types and saves the trimmed name on submit', async () => {
    const { fixture, form, input, save } = await setup();
    input.value = '  Rock  ';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.name()).toBe('  Rock  ');
    expect(save.disabled).toBe(false);

    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(fixture.componentInstance.saved).toEqual(['Rock']);
  });

  it('does not save blanks, shows errors and cancels', async () => {
    const { fixture, el, form, input, cancel } = await setup();
    input.value = '   ';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(fixture.componentInstance.saved).toEqual([]);

    fixture.componentInstance.error.set('That name is taken');
    fixture.detectChanges();
    expect(el.querySelector('.error')?.textContent).toBe('That name is taken');
    expect(input.getAttribute('aria-invalid')).toBe('true');

    cancel.click();
    expect(fixture.componentInstance.cancelled).toBe(1);
  });
});
