import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

const LOGIN_ENDPOINT = '/api/login';
const TOKEN_COOKIE_KEY = 'auth_token';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip adding token for login requests
  if (req.url.includes(LOGIN_ENDPOINT)) {
    return next(req);
  }

  const cookieService = inject(CookieService);
  const token = cookieService.get(TOKEN_COOKIE_KEY);

  if (!token) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authReq);
};


