import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import jwt_decode from 'jwt-decode';

interface LoginResp { token: string; user?: any; }

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'wazuh_token';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
    return this.http.post<LoginResp>('/api/auth/login', { username, password });
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  isLogged(): boolean {
    const t = this.getToken();
    if (!t) return false;
    try {
      const payload: any = jwt_decode(t);
      // comprueba expiración si quieres
      return !!payload && !!payload.sub;
    } catch {
      return false;
    }
  }

  getRole(): string | null {
    const t = this.getToken();
    if (!t) return null;
    try {
      const payload: any = jwt_decode(t);
      return payload.role || null;
    } catch {
      return null;
    }
  }

  getUsername(): string | null {
    const t = this.getToken();
    if (!t) return null;
    try {
      const payload: any = jwt_decode(t);
      return payload.username || payload.sub || null;
    } catch {
      return null;
    }
  }
}