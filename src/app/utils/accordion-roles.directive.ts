import { AfterViewChecked, Directive, ElementRef } from '@angular/core';

/**
 * ng-bootstrap 12's <ngb-accordion> marks itself up as tabs (tablist / tab /
 * tabpanel) with a button inside each "tab", which screen readers announce
 * wrongly ("interactive inside interactive"). Newer ng-bootstrap uses the
 * standard accordion pattern instead; this applies that pattern to the old one:
 *   header -> heading (level 3) containing the existing toggle button
 *   panel  -> region labelled by its header
 * Panels are created when opened, so it re-checks after each render.
 */
@Directive({
  selector: 'ngb-accordion',
  standalone: true,
})
export class AccordionRolesDirective implements AfterViewChecked {
  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewChecked(): void {
    const el = this.host.nativeElement;
    if (el.getAttribute('role') === 'tablist') el.removeAttribute('role');
    el.removeAttribute('aria-multiselectable'); // only valid on a tablist
    el.querySelectorAll(':scope > .accordion-item > [role="tab"]').forEach((h) => {
      h.setAttribute('role', 'heading');
      h.setAttribute('aria-level', '3');
    });
    el.querySelectorAll(':scope > .accordion-item > [role="tabpanel"]').forEach((p) => p.setAttribute('role', 'region'));
  }
}
