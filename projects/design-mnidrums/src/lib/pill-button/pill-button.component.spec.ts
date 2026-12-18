import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PillButtonComponent, PillButtonVariant } from './pill-button.component';

@Component({
  imports: [PillButtonComponent],
  template: `<mni-pill-button [variant]="variant()" [disabled]="disabled()" size="small" (clicked)="clicks = clicks + 1">Save</mni-pill-button>`,
})
class HostComponent {
  readonly variant = signal<PillButtonVariant>('primary');
  readonly disabled = signal(false);
  clicks = 0;
}

describe('PillButtonComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    return { fixture, button };
  }

  it('shows the projected label with the variant and size classes', () => {
    const { button } = setup();
    expect(button.textContent?.trim()).toBe('Save');
    expect(button.type).toBe('button');
    expect(button.classList).toContain('primary');
    expect(button.classList).toContain('small');
    expect(button.hasAttribute('aria-pressed')).toBe(false);
  });

  it('emits clicked, but not while disabled', () => {
    const { fixture, button } = setup();
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(button.disabled).toBe(true);
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
