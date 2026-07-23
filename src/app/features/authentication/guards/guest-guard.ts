import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const guestGuard: CanActivateFn = () => {
  const route = inject(Router);
  const auth = inject(AuthService);
  if(auth.isAuthenticated()) {
    return route.createUrlTree(['/dashboard']);
  }
  return true;
};
