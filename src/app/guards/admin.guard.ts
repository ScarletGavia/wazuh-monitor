import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const role = localStorage.getItem('userRole');
  return role === 'admin';
};
