import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private router: Router) {}

  login() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) =>
      u.username === this.username && u.password === this.password
    );

    if (!user) {
      this.error = 'Usuario o contraseña incorrectos';
      return;
    }

    localStorage.setItem('username', user.username);
    localStorage.setItem('userRole', user.role);

    if (user.role === 'admin') this.router.navigate(['/admin']);
    else this.router.navigate(['/dashboard']);
  }
}
