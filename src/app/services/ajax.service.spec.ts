import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { AjaxService } from './ajax.service';

describe('AjaxService', () => {
  let service: AjaxService;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(AjaxService);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    backend.verify();
    localStorage.removeItem('accessToken');
  });

  it('post2 sends JSON to the Node API with the login token and app headers', () => {
    localStorage.setItem('accessToken', 'abc123');
    service.post2({ store_id: 3 }, 'store/store_table_lists').subscribe();
    const req = backend.expectOne(`${environment.apiUrl2}/store/store_table_lists`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ store_id: 3 });
    expect(req.request.headers.get('token')).toBe('abc123');
    expect(req.request.headers.get('Content-Type')).toContain('application/json');
    expect(req.request.headers.get('Language-Code')).toBe('en');
    expect(req.request.headers.get('App-Version')).toBe('2.2.1');
    req.flush({ status: 1 });
  });

  it('sends an empty token when logged out (the API then answers 401)', () => {
    service.post2({}, 'admin/helps').subscribe();
    const req = backend.expectOne(`${environment.apiUrl2}/admin/helps`);
    expect(req.request.headers.get('token')).toBe('');
    req.flush({});
  });

  it('file uploads leave Content-Type to the browser (multipart boundary)', () => {
    localStorage.setItem('accessToken', 'abc123');
    const form = new FormData();
    service.formData2(form, 'store/manage_store').subscribe();
    const req = backend.expectOne(`${environment.apiUrl2}/store/manage_store`);
    expect(req.request.headers.has('Content-Type')).toBeFalse();
    expect(req.request.headers.get('token')).toBe('abc123');
    expect(req.request.body).toBe(form);
    req.flush({});
  });

  it('builds list query strings with each value URL-encoded', () => {
    const q = service.paginationStringReturn({
      page: 2, search_string: 'tea & coffee #1', sort_by: 'name', sort_direction: 'asc', size: 20, query_status: 1,
    });
    expect(q).toBe('page=2&search_string=tea%20%26%20coffee%20%231&sort_by=name&sort_direction=asc&size=20&query_status=1');
  });
});
