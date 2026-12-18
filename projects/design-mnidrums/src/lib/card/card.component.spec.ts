import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CardComponent } from './card.component';

@Component({
  imports: [CardComponent],
  template: `
    <mni-card [heading]="heading()" subtitle="Who you teach" [headingLevel]="level()" [variant]="variant()">
      <button mniCardActions>Add</button>
      <p class="body">Body</p>
    </mni-card>
  `,
})
class HostComponent {
  readonly heading = signal<string | null>('Students');
  readonly level = signal<2 | 3>(2);
  readonly variant = signal<'card' | 'section'>('card');
}

describe('CardComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('labels the section with its heading and projects actions and body', () => {
    const { el } = setup();
    const section = el.querySelector('section')!;
    const h2 = el.querySelector('h2')!;
    expect(h2.textContent).toBe('Students');
    expect(section.getAttribute('aria-labelledby')).toBe(h2.id);
    expect(section.classList).toContain('card');
    expect(el.querySelector('.subtitle')?.textContent).toBe('Who you teach');
    expect(el.querySelector('.actions button')?.textContent).toBe('Add');
    expect(el.querySelector('.body')).not.toBeNull();
  });

  it('switches heading level and variant, and works without a heading', () => {
    const { fixture, el } = setup();
    fixture.componentInstance.level.set(3);
    fixture.componentInstance.variant.set('section');
    fixture.detectChanges();
    expect(el.querySelector('h3')?.textContent).toBe('Students');
    expect(el.querySelector('section')?.classList).toContain('section');

    fixture.componentInstance.heading.set(null);
    fixture.detectChanges();
    expect(el.querySelector('header')).toBeNull();
    expect(el.querySelector('section')?.hasAttribute('aria-labelledby')).toBe(false);
  });
});
