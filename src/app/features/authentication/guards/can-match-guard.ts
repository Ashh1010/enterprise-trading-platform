import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const canMatchGuard: CanMatchFn = () => {
  const route = inject(Router);
  const auth = inject(AuthService);
  return auth.getRole() === 'admin' ? true : route.createUrlTree(['/dashboard']);
};
