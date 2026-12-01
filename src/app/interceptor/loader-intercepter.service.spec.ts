import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { SpinnerService } from '../services/custom/spinner.service';
import { MenuStateService } from '../services/menu-state.service';
import { LoaderIntercepterService } from './loader-intercepter.service';

describe('LoaderIntercepterService', () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let router: jasmine.SpyObj<Router>;
  let spinner: jasmine.SpyObj<SpinnerService>;
  let menu: jasmine.SpyObj<MenuStateService>;

  beforeEach(() => {
    router = jasmine.createSpyObj('Router', ['navigate']);
    spinner = jasmine.createSpyObj('SpinnerService', ['show', 'hide']);
    menu = jasmine.createSpyObj('MenuStateService', ['close']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: HTTP_INTERCEPTORS, useClass: LoaderIntercepterService, multi: true },
        { provide: Router, useValue: router },
        { provide: SpinnerService, useValue: spinner },
        { provide: MenuStateService, useValue: menu },
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    localStorage.setItem('accessToken', 'test-token');
  });

  afterEach(() => {
    backend.verify();
    localStorage.removeItem('accessToken');
  });

  it('shows the spinner during a request and hides it after', () => {
    http.get('/api/x').subscribe();
    expect(spinner.show).toHaveBeenCalled();
    expect(spinner.hide).not.toHaveBeenCalled();
    backend.expectOne('/api/x').flush({ status: 1 });
    expect(spinner.hide).toHaveBeenCalled();
  });

  it('on 401 logs the user out: clears storage, closes the menu, goes to login', () => {
    let error: any;
    http.get('/api/x').subscribe({ error: (e) => (error = e) });
    backend.expectOne('/api/x').flush({ message: 'Please log in again' }, { status: 401, statusText: 'Unauthorized' });
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(menu.close).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
    expect(error).toBeDefined();
    expect(spinner.hide).toHaveBeenCalled();
  });

  it('passes other errors on to the screen that made the request', () => {
    let error: any;
    http.get('/api/x').subscribe({ error: (e) => (error = e) });
    backend.expectOne('/api/x').flush({ message: 'boom' }, { status: 500, statusText: 'Server Error' });
    expect(error?.status).toBe(500);
    expect(router.navigate).not.toHaveBeenCalled();
    expect(localStorage.getItem('accessToken')).toBe('test-token');
  });
});
