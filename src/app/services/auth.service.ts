import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DemoModeService } from './demo-mode.component';

@Injectable({ providedIn: 'root' })
export class AuthService {
//se debe cambiar 
  //private apiUrl = 'http://10.46.183.59:3000/api';
  private apiUrl = 'http://146.83.102.23:3000/api';
  constructor(
    private router: Router,
    private http: HttpClient,
    private demo: DemoModeService
  ) {}

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get user(): any {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  isAdmin(): boolean {
    return this.user?.role === 'admin';
  }

  async login(username: string, password: string): Promise<boolean> {
    const MOCK = this.demo.demoMode;
    /* ================= MOCK ================= */
    if (MOCK) {
      if (username === 'admin' && password === 'admin123') {
        this.setSession({ id: 1, username, role: 'admin' });
        return true;
      }
      if (username === 'user' && password === 'user123') {
        this.setSession({ id: 2, username, role: 'user' });
        return true;
      }
      return false;
    }

    /* ============== BACKEND REAL ============== */
    try {
      const res: any = await this.http.post(
        `${this.apiUrl}/auth/login`,
        { username, password }
      ).toPromise();

      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      return true;

    } catch {
      return false;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  private setSession(user: any) {
    localStorage.setItem('token', 'mock-token');
    localStorage.setItem('user', JSON.stringify(user));
  }
}
