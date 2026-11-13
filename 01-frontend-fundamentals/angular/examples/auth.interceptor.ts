import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
} from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import { AuthTokenService } from './auth-token.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(AuthTokenService);

  return from(tokenService.getAccessToken()).pipe(
    switchMap((token) => {
      const headers = req.headers.set('X-Correlation-Id', crypto.randomUUID());
      const authenticatedRequest = token
        ? req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`,
              'X-Correlation-Id': headers.get('X-Correlation-Id') ?? '',
            },
          })
        : req.clone({ headers });

      return next(authenticatedRequest);
    }),
  );
};
