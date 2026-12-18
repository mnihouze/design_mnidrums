import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { TagChipComponent } from './tag-chip.component';

@Component({
  imports: [TagChipComponent],
  template: `<mni-tag-chip label="Rock" [count]="3" [(selected)]="selected" />`,
})
class HostComponent {
  readonly selected = signal(false);
}

describe('TagChipComponent', () => {
  it('toggles selected both ways and reflects it in aria-pressed', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent).toContain('Rock');
    expect(button.querySelector('.n')?.textContent).toBe('3');
    expect(button.getAttribute('aria-pressed')).toBe('false');

    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe(true);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.classList).toContain('on');

    fixture.componentInstance.selected.set(false);
    fixture.detectChanges();
    expect(button.classList).not.toContain('on');
  });
});
