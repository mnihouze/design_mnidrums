import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { SearchFieldComponent } from './search-field.component';

@Component({
  imports: [SearchFieldComponent],
  template: `<mni-search-field label="Search materials" placeholder="Search…" [(value)]="query" />`,
})
class HostComponent {
  readonly query = signal('rock');
}

describe('SearchFieldComponent', () => {
  it('shows the value, labels the input and updates the value as the user types', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('search');
    expect(input.value).toBe('rock');
    expect(input.getAttribute('aria-label')).toBe('Search materials');
    expect(input.placeholder).toBe('Search…');

    input.value = 'jazz';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.query()).toBe('jazz');

    fixture.componentInstance.query.set('');
    fixture.detectChanges();
    expect(input.value).toBe('');
  });
});
