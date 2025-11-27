import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    if (!this.auth.isLogged()) {
      return this.router.parseUrl('/login');
    }
    const role = this.auth.getRole();
    if (role !== 'admin') {
      // opcional: redirigir a dashboard o mostrar "acceso denegado"
      return this.router.parseUrl('/');
    }
    return true;
  }
}