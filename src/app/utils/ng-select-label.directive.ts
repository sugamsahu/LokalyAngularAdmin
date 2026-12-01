import { AfterViewInit, Directive, DoCheck, ElementRef, Host, Input, Optional, Self } from '@angular/core';
import { NgSelectComponent } from '@ng-select/ng-select';
import { NgControl } from '@angular/forms';

let nextId = 0;

/**
 * Gives every <ng-select> search box an accessible name, so screen readers
 * announce what the drop-down is for. ng-select 8 has no aria-label input, and
 * the app has 300+ drop-downs, so this applies to all of them by selector.
 *
 * A drop-down with no visible label can be named directly:
 *   <ng-select [a11yLabel]="'USER_TYPE' | translate">
 *
 * Otherwise the name is, in order of preference:
 *   1. one the page already set (aria-label / aria-labelledby / labelForId);
 *   2. the field's visible <label>: a label in the same form group that comes
 *      before the drop-down, linked with aria-labelledby so it follows
 *      language changes;
 *   3. the placeholder;
 *   4. the form control name, as words ("store_id" -> "store").
 */
@Directive({
  selector: 'ng-select',
  standalone: true,
})
export class NgSelectLabelDirective implements AfterViewInit, DoCheck {
  /** Name to announce when the drop-down has no visible label. */
  @Input() a11yLabel?: string | null;

  private input?: HTMLInputElement;
  private usesFallback = false;

  constructor(
    @Host() private select: NgSelectComponent,
    private host: ElementRef<HTMLElement>,
    @Optional() @Self() private control: NgControl | null,
  ) {}

  ngAfterViewInit(): void {
    this.input = this.select.searchInput?.nativeElement;
    const input = this.input;
    if (!input) return;
    if (this.a11yLabel != null) {
      this.usesFallback = true;
      this.ngDoCheck();
      return;
    }
    if (input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby') || this.select.labelForId) return;

    const label = this.findLabel();
    if (label) {
      if (!label.id) label.id = `ng-select-label-${++nextId}`;
      input.setAttribute('aria-labelledby', label.id);
      return;
    }
    this.usesFallback = true;
    this.ngDoCheck();
  }

  /** Placeholders are often translated after the first render, so keep the fallback name current. */
  ngDoCheck(): void {
    if (!this.usesFallback || !this.input) return;
    const name = this.fallbackName();
    if (name && this.input.getAttribute('aria-label') !== name) this.input.setAttribute('aria-label', name);
  }

  private findLabel(): HTMLElement | null {
    const me = this.host.nativeElement;
    let scope: HTMLElement | null = me.parentElement;
    // Look a few levels up: label and drop-down usually share a form-group / row.
    for (let depth = 0; scope && depth < 4; depth++, scope = scope.parentElement) {
      const labels = Array.from(scope.querySelectorAll('label')).filter(
        (l) => !l.contains(me) && !l.querySelector('input,select,textarea') && (l.textContent || '').trim()
          && !!(l.compareDocumentPosition(me) & Node.DOCUMENT_POSITION_FOLLOWING),
      );
      // Only use it when it clearly belongs to this drop-down: the scope holds one drop-down.
      if (labels.length && scope.querySelectorAll('ng-select').length === 1) return labels[labels.length - 1];
      if (scope.querySelectorAll('ng-select').length > 1) return null;
    }
    return null;
  }

  private fallbackName(): string {
    if (this.a11yLabel != null) return String(this.a11yLabel).trim();
    const placeholder = (this.select.placeholder || '').trim();
    if (placeholder) return placeholder;
    const name = this.control?.name ?? this.host.nativeElement.getAttribute('name');
    return name ? String(name).replace(/_id$/, '').replace(/[_-]+/g, ' ').trim() : '';
  }
}
