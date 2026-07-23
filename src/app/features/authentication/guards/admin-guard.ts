import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = () => {
  const route = inject(Router);
  const auth = inject(AuthService);
  if(auth.getRole() === 'admin') {
    return true;
  }
  return route.createUrlTree(['/dashboard']);
};
