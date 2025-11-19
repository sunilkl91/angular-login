import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from './auth.service';
import { LoginResponse } from '../models/loginResponse';
import { environment } from '../../environments/environment';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: jasmine.SpyObj<Router>;
  let cookieService: jasmine.SpyObj<CookieService>;

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const cookieServiceSpy = jasmine.createSpyObj('CookieService', ['set', 'get', 'check', 'delete']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: Router, useValue: routerSpy },
        { provide: CookieService, useValue: cookieServiceSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    cookieService = TestBed.inject(CookieService) as jasmine.SpyObj<CookieService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should login successfully and set cookies', (done) => {
      const mockResponse: LoginResponse = {
        token: 'test-token',
        user: { email: 'test@example.com' }
      };
      const email = 'test@example.com';
      const password = 'password123';

      cookieService.set.and.returnValue(undefined);

      service.login(email, password).subscribe({
        next: (success) => {
          expect(success).toBe(true);
          expect(cookieService.set).toHaveBeenCalledTimes(2);
          done();
        }
      });

      const req = httpMock.expectOne(`${environment.API_URL}/login`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ email, password });
      req.flush(mockResponse);
    });

    it('should handle login error and return false', (done) => {
      const email = 'test@example.com';
      const password = 'password123';

      cookieService.set.and.returnValue(undefined);

      service.login(email, password).subscribe({
        next: (success) => {
          expect(success).toBe(false);
          expect(cookieService.set).not.toHaveBeenCalled();
          done();
        }
      });

      const req = httpMock.expectOne(`${environment.API_URL}/login`);
      req.error(new ErrorEvent('Network error'));
    });

    it('should return false if token is missing', (done) => {
      const mockResponse: LoginResponse = {
        token: ''
      };
      const email = 'test@example.com';
      const password = 'password123';

      service.login(email, password).subscribe({
        next: (success) => {
          expect(success).toBe(false);
          done();
        }
      });

      const req = httpMock.expectOne(`${environment.API_URL}/login`);
      req.flush(mockResponse);
    });
  });

  describe('logout', () => {
    it('should delete cookies and navigate to login', () => {
      cookieService.delete.and.returnValue(undefined);
      router.navigate.and.returnValue(Promise.resolve(true));

      service.logout();

      expect(cookieService.delete).toHaveBeenCalledTimes(2);
      expect(router.navigate).toHaveBeenCalledWith(['/login']);
    });
  });

  describe('isAuthenticated', () => {
    it('should return true if token cookie exists', () => {
      cookieService.check.and.returnValue(true);

      const result = service.isAuthenticated();

      expect(result).toBe(true);
      expect(cookieService.check).toHaveBeenCalled();
    });

    it('should return false if token cookie does not exist', () => {
      cookieService.check.and.returnValue(false);

      const result = service.isAuthenticated();

      expect(result).toBe(false);
    });
  });

  describe('getUserEmail', () => {
    it('should return user email from cookie', () => {
      const email = 'test@example.com';
      cookieService.get.and.returnValue(email);

      const result = service.getUserEmail();

      expect(result).toBe(email);
      expect(cookieService.get).toHaveBeenCalled();
    });

    it('should return null if email cookie does not exist', () => {
      cookieService.get.and.returnValue('');

      const result = service.getUserEmail();

      expect(result).toBeNull();
    });
  });

  describe('getToken', () => {
    it('should return token from cookie', () => {
      const token = 'test-token';
      cookieService.get.and.returnValue(token);

      const result = service.getToken();

      expect(result).toBe(token);
      expect(cookieService.get).toHaveBeenCalled();
    });

    it('should return null if token cookie does not exist', () => {
      cookieService.get.and.returnValue('');

      const result = service.getToken();

      expect(result).toBeNull();
    });
  });
});

