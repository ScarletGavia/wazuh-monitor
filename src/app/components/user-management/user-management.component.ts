import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {NgIf, NgFor } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [FormsModule,NgIf, NgFor, NavbarComponent],
  templateUrl: './user-management.component.html'
})
export class UserManagementComponent {
  users = JSON.parse(localStorage.getItem('users') || '[]');
  newUser = { username: '', password: '', role: 'operador' };
  error = '';

  
  addUser() {
    if (!this.newUser.username || !this.newUser.password) {
      this.error = 'Completa todos los campos.';
      return;
    }

    this.users.push({ ...this.newUser });
    localStorage.setItem('users', JSON.stringify(this.users));
    this.newUser = { username: '', password: '', role: 'operador' };
    this.error = '';
  }

  deleteUser(x: any) {
   
    this.users = this.users.filter((u: any) => u.username !== x.username);
    localStorage.setItem('users', JSON.stringify(this.users));
  }
}
