import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.getUser();
  const allowedRoles = route.data?.['roles'] as string[];

    if (!user) {
    router.navigate(['/login']);
    return false;
  }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
    alert('Access Denied: You do not have permission to view this page.');
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};
