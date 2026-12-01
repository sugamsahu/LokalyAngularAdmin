import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgSelectLabelDirective } from './ng-select-label.directive';

@Component({
  standalone: true,
  imports: [FormsModule, NgSelectModule, NgSelectLabelDirective],
  template: `
    <div class="form-group" id="labelled">
      <label>Country</label>
      <ng-select [items]="items" [(ngModel)]="a" name="country_id"></ng-select>
    </div>
    <div id="placeholder">
      <ng-select [items]="items" [(ngModel)]="b" [placeholder]="placeholder"></ng-select>
    </div>
    <div id="named">
      <ng-select [items]="items" [(ngModel)]="c" [a11yLabel]="name"></ng-select>
    </div>
    <div id="by-field-name">
      <ng-select [items]="items" [(ngModel)]="d" name="store_id"></ng-select>
    </div>
  `,
})
class HostComponent {
  items = ['x', 'y'];
  a: any; b: any; c: any; d: any;
  placeholder = 'Select a state';
  name = 'User Type';
}

describe('NgSelectLabelDirective', () => {
  const input = (root: HTMLElement, id: string) => root.querySelector(`#${id} .ng-select input`) as HTMLInputElement;

  it('names every drop-down search box', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;

    // 1. visible label, linked so it follows language changes
    const labelled = input(root, 'labelled');
    const labelId = labelled.getAttribute('aria-labelledby')!;
    expect(root.querySelector('#' + labelId)?.textContent).toBe('Country');

    // 2. placeholder, 3. explicit name, 4. field name as words
    expect(input(root, 'placeholder').getAttribute('aria-label')).toBe('Select a state');
    expect(input(root, 'named').getAttribute('aria-label')).toBe('User Type');
    expect(input(root, 'by-field-name').getAttribute('aria-label')).toBe('store');
  });

  it('keeps the name current when the text changes (e.g. language switch)', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.componentInstance.placeholder = 'Staat auswählen';
    fixture.componentInstance.name = 'Benutzertyp';
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(input(root, 'placeholder').getAttribute('aria-label')).toBe('Staat auswählen');
    expect(input(root, 'named').getAttribute('aria-label')).toBe('Benutzertyp');
  });

  it('does not guess when two drop-downs share one label area', () => {
    @Component({
      standalone: true,
      imports: [FormsModule, NgSelectModule, NgSelectLabelDirective],
      template: `<div><label>Range</label><ng-select [items]="[]" [(ngModel)]="a"></ng-select><ng-select [items]="[]" [(ngModel)]="b"></ng-select></div>`,
    })
    class TwoComponent { a: any; b: any; }
    const fixture = TestBed.createComponent(TwoComponent);
    fixture.detectChanges();
    const inputs = fixture.nativeElement.querySelectorAll('.ng-select input');
    inputs.forEach((i: HTMLInputElement) => expect(i.hasAttribute('aria-labelledby')).toBeFalse());
  });
});
