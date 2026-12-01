import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { TrackByKeyDirective } from './track-by-key.directive';

@Component({
  standalone: true,
  imports: [NgFor, TrackByKeyDirective],
  template: `<ul><li *ngFor="let row of rows; trackByKey: 'id'">{{ row.name }}</li></ul>`,
})
class HostComponent {
  rows: any[] = [];
}

describe('TrackByKeyDirective', () => {
  it('keeps the same row elements when a reload returns new objects with the same ids', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.rows = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }];
    fixture.detectChanges();
    const before = Array.from(fixture.nativeElement.querySelectorAll('li'));

    // A reload from the API: new objects, same ids, one changed value.
    fixture.componentInstance.rows = [{ id: 1, name: 'A' }, { id: 2, name: 'B2' }];
    fixture.detectChanges();
    const after = Array.from(fixture.nativeElement.querySelectorAll('li')) as HTMLElement[];

    expect(after[0]).toBe(before[0] as HTMLElement);
    expect(after[1]).toBe(before[1] as HTMLElement);
    expect(after[1].textContent).toBe('B2');
  });

  it('replaces a row whose id changed', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.rows = [{ id: 1, name: 'A' }];
    fixture.detectChanges();
    const before = fixture.nativeElement.querySelector('li');

    fixture.componentInstance.rows = [{ id: 3, name: 'C' }];
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('li')).not.toBe(before);
  });
});
