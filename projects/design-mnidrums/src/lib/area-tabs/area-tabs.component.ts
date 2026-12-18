import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/** One tab of an {@link AreaTabsComponent}. */
export interface AreaTab {
  id: string;
  label: string;
  /** When given the tab is a link (middle click opens it in a new tab); a plain click only changes `active`. */
  href?: string;
}

/**
 * The pill tabs on top of an area (Teacher area: Library, Books, Student
 * progress). `active` holds the id of the current tab; the app does the
 * navigation when it changes.
 *
 * ```html
 * <mni-area-tabs [tabs]="tabs" [label]="t.area" [(active)]="tab" />
 * ```
 */
@Component({
  selector: 'mni-area-tabs',
  template: `
    <nav class="tabs" [attr.aria-label]="label()">
      @for (tab of tabs(); track tab.id) {
        @if (tab.href) {
          <a [href]="tab.href" [class.on]="tab.id === active()" [attr.aria-current]="tab.id === active() ? 'page' : null" (click)="onLink($event, tab)">{{ tab.label }}</a>
        } @else {
          <button type="button" [class.on]="tab.id === active()" [attr.aria-current]="tab.id === active() ? 'page' : null" (click)="active.set(tab.id)">{{ tab.label }}</button>
        }
      }
    </nav>
  `,
  styles: `
    :host { display: block; }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    a, button {
      min-height: 44px; box-sizing: border-box; display: inline-flex; align-items: center; padding: 0 20px;
      border-radius: 999px; border: 2px solid var(--gold-deep); background: var(--paper); color: var(--ink);
      text-decoration: none; font: 700 15px Roboto, system-ui, sans-serif; cursor: pointer;
    }
    a:hover, button:hover { color: var(--ink); background: var(--chip); }
    .on, .on:hover { border-color: var(--ink); background: var(--ink); color: var(--t-on-dk); }
    a:focus-visible, button:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class AreaTabsComponent {
  readonly tabs = input.required<readonly AreaTab[]>();
  /** Accessible name of the tab bar. */
  readonly label = input.required<string>();
  readonly active = model<string | null>(null);

  /** A plain click stays in the app; clicks with a modifier key keep the browser's behaviour. */
  protected onLink(event: MouseEvent, tab: AreaTab): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.active.set(tab.id);
  }
}
