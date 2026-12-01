import { TestBed } from '@angular/core/testing';
import { NgEventBus } from 'ng-event-bus';
import { CommonService } from './common.service';
import { MenuStateService } from './menu-state.service';

describe('MenuStateService', () => {
  let service: MenuStateService;
  let common: jasmine.SpyObj<CommonService>;
  let bus: jasmine.SpyObj<NgEventBus>;

  beforeEach(() => {
    common = jasmine.createSpyObj('CommonService', ['AClicked']);
    bus = jasmine.createSpyObj('NgEventBus', ['cast']);
    TestBed.configureTestingModule({
      providers: [
        { provide: CommonService, useValue: common },
        { provide: NgEventBus, useValue: bus },
      ],
    });
    service = TestBed.inject(MenuStateService);
    document.body.classList.remove('menu-open');
    localStorage.removeItem('sidebarOpen');
  });

  afterEach(() => {
    document.body.classList.remove('menu-open');
    localStorage.removeItem('sidebarOpen');
  });

  it('starts closed', () => {
    expect(service.isOpen).toBeFalse();
  });

  it('opening adds menu-open to <body> and tells the screens that listen', () => {
    service.toggle();
    expect(service.isOpen).toBeTrue();
    expect(document.body.classList).toContain('menu-open');
    expect(localStorage.getItem('sidebarOpen')).toBe('true');
    // POS checks this value as a boolean, so it must not be the string "false".
    expect(common.AClicked).toHaveBeenCalledWith(true as any);
    expect(bus.cast).toHaveBeenCalledWith('onCollapse');
  });

  it('closing removes menu-open again', () => {
    service.toggle();
    service.toggle();
    expect(service.isOpen).toBeFalse();
    expect(document.body.classList).not.toContain('menu-open');
    expect(localStorage.getItem('sidebarOpen')).toBe('false');
    expect(common.AClicked).toHaveBeenCalledWith(false as any);
  });

  it('close() on a closed menu does not notify anyone', () => {
    service.close();
    expect(common.AClicked).not.toHaveBeenCalled();
    expect(bus.cast).not.toHaveBeenCalled();
  });

  it('close() also clears a stray menu-open class', () => {
    document.body.classList.add('menu-open');
    service.close();
    expect(document.body.classList).not.toContain('menu-open');
  });

  it('publishes each change on open$', () => {
    const seen: boolean[] = [];
    const sub = service.open$.subscribe((v) => seen.push(v));
    service.toggle();
    service.close();
    sub.unsubscribe();
    expect(seen).toEqual([false, true, false]);
  });
});
