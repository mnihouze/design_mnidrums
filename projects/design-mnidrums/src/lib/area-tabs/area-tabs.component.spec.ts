import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AreaTab, AreaTabsComponent } from './area-tabs.component';

@Component({
  imports: [AreaTabsComponent],
  template: `<mni-area-tabs [tabs]="tabs" label="Teacher area" [(active)]="active" />`,
})
class HostComponent {
  readonly tabs: AreaTab[] = [
    { id: 'library', label: 'Library', href: '/teacher' },
    { id: 'books', label: 'Books', href: '/teacher/books' },
    { id: 'progress', label: 'Student progress' },
  ];
  readonly active = signal<string | null>('library');
}

describe('AreaTabsComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('renders links and buttons and marks the active tab', () => {
    const { el } = setup();
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Teacher area');
    const links = el.querySelectorAll('a');
    expect(links.length).toBe(2);
    expect(links[1].getAttribute('href')).toBe('/teacher/books');
    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].hasAttribute('aria-current')).toBe(false);
    expect(el.querySelector('button')?.textContent).toBe('Student progress');
  });

  it('changes active on a plain click without following the link', () => {
    const { fixture, el } = setup();
    const books = el.querySelectorAll('a')[1];
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    books.dispatchEvent(click);
    fixture.detectChanges();
    expect(click.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.active()).toBe('books');
    expect(books.classList).toContain('on');

    el.querySelector('button')!.click();
    expect(fixture.componentInstance.active()).toBe('progress');
  });

  it('leaves ctrl+click to the browser', () => {
    const { fixture, el } = setup();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ctrlKey: true });
    let preventedByTabs: boolean | null = null;
    // Record what the component did, then stop jsdom from trying to navigate.
    const record = (event: Event) => {
      preventedByTabs = event.defaultPrevented;
      event.preventDefault();
    };
    el.addEventListener('click', record);
    el.querySelectorAll('a')[1].dispatchEvent(click);
    el.removeEventListener('click', record);
    expect(preventedByTabs).toBe(false);
    expect(fixture.componentInstance.active()).toBe('library');
  });
});
