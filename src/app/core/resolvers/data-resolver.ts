import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { AuthService } from '../../features/authentication/services/auth';
import { catchError, EMPTY } from 'rxjs';

export const dataResolver: ResolveFn<any> = () => {
  const router = inject(Router);
  return inject(AuthService).getUserData().pipe(
    catchError(() => {
      router.navigate(['/']);
      return EMPTY;
    })
  )
};
