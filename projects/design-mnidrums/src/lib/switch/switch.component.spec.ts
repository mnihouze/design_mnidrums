import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { SwitchComponent } from './switch.component';

@Component({
  imports: [SwitchComponent],
  template: `<mni-switch label="Published" [disabled]="disabled()" [labelHidden]="hidden()" [(checked)]="on" />`,
})
class HostComponent {
  readonly on = signal(false);
  readonly disabled = signal(false);
  readonly hidden = signal(false);
}

describe('SwitchComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[role="switch"]');
    return { fixture, button };
  }

  it('flips checked and aria-checked on click', () => {
    const { fixture, button } = setup();
    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(button.textContent?.trim()).toBe('Published');
    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.on()).toBe(true);
    expect(button.getAttribute('aria-checked')).toBe('true');
  });

  it('can hide the label visually and be disabled', () => {
    const { fixture, button } = setup();
    fixture.componentInstance.hidden.set(true);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(button.getAttribute('aria-label')).toBe('Published');
    expect(button.querySelector('.label')).toBeNull();
    button.click();
    expect(fixture.componentInstance.on()).toBe(false);
  });
});
