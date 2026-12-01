import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { AccordionRolesDirective } from './accordion-roles.directive';

@Component({
  standalone: true,
  imports: [NgbAccordionModule, AccordionRolesDirective],
  template: `
    <ngb-accordion activeIds="a">
      <ngb-panel id="a" title="Delivery"><ng-template ngbPanelContent>Body A</ng-template></ngb-panel>
      <ngb-panel id="b" title="Pickup"><ng-template ngbPanelContent>Body B</ng-template></ngb-panel>
    </ngb-accordion>`,
})
class HostComponent {}

describe('AccordionRolesDirective', () => {
  it('uses the accordion pattern instead of tab roles', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement.querySelector('ngb-accordion');

    expect(root.getAttribute('role')).toBeNull();
    expect(root.hasAttribute('aria-multiselectable')).toBeFalse();
    expect(root.querySelectorAll('[role="tab"], [role="tabpanel"]').length).toBe(0);

    const headers = root.querySelectorAll('[role="heading"]');
    expect(headers.length).toBe(2);
    expect(headers[0].getAttribute('aria-level')).toBe('3');
    // the toggle button is still inside the heading
    expect(headers[0].querySelector('button')?.textContent).toContain('Delivery');

    const region = root.querySelector('[role="region"]')!;
    expect(region.getAttribute('aria-labelledby')).toBe('a-header');
  });

  it('fixes a panel that is opened later', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement.querySelector('ngb-accordion');
    (root.querySelectorAll('[role="heading"] button')[1] as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(root.querySelectorAll('[role="tabpanel"]').length).toBe(0);
    expect(root.querySelector('#b')?.getAttribute('role')).toBe('region');
  });
});
