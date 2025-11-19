import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { environment } from '../../environments/environment';
import { LoginResponse } from '../models/loginResponse';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_EMAIL_KEY = 'user_email';
  private readonly API_URL = `${environment.API_URL}/login`;
  private readonly COOKIE_EXPIRY_DAYS = 7;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
  ) {}

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(this.API_URL, { email, password }).pipe(
      map(response => {
        if (response?.token) {
          this.setAuthCookies(response.token, email);
          return true;
        }
        return false;
      }),
      catchError((error) => {
        console.error('Login error:', error);
        return of(false);
      })
    );
  }

  logout(): void {
    this.cookieService.delete(this.TOKEN_KEY, '/');
    this.cookieService.delete(this.USER_EMAIL_KEY, '/');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.cookieService.check(this.TOKEN_KEY);
  }

  getUserEmail(): string | null {
    return this.cookieService.get(this.USER_EMAIL_KEY) || null;
  }

  getToken(): string | null {
    return this.cookieService.get(this.TOKEN_KEY) || null;
  }

  private setAuthCookies(token: string, email: string): void {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + this.COOKIE_EXPIRY_DAYS);
    
    this.cookieService.set(this.TOKEN_KEY, token, expiryDate, '/', undefined, true, 'Strict');
    this.cookieService.set(this.USER_EMAIL_KEY, email, expiryDate, '/', undefined, true, 'Strict');
  }
}

