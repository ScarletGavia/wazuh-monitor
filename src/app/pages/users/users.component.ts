import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';
import { DemoModeService } from '../../services/demo-mode.component';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  users: User[] = [];
  newUser: Omit<User, 'id'> = { username: '', role: 'user' };
  editingUser: User | null = null;

  loading = false;
  error = '';

  constructor(
    private usersService: UsersService,
    private demo: DemoModeService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {

    // 🧪 DEMO MODE → mock directo
    if (this.demo.demoMode) {
      this.users = USERS_MOCK;
      this.loading = false;
      return;
    }

    // 🔌 BACKEND REAL
    this.loading = true;
    this.error = '';

    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Error cargando usuarios';
        this.loading = false;
      }
    });
  }

  createUser() {
    if (!this.newUser.username) return;

    // DEMO MODE
    if (this.demo.demoMode) {
      this.users.push({
        id: Date.now(),
        ...this.newUser
      });
      this.newUser = { username: '', role: 'user' };
      return;
    }

    // BACKEND REAL
    this.usersService.createUser(this.newUser).subscribe({
      next: () => {
        this.newUser = { username: '', role: 'user' };
        this.loadUsers();
      },
      error: () => {
        this.error = 'Error creando usuario';
      }
    });
  }

  editUser(user: User) {
    this.editingUser = { ...user };
  }

  saveEdit() {
    if (!this.editingUser) return;

    // DEMO MODE
    if (this.demo.demoMode) {
      const idx = this.users.findIndex(u => u.id === this.editingUser!.id);
      if (idx >= 0) this.users[idx] = this.editingUser;
      this.editingUser = null;
      return;
    }

    // BACKEND REAL
    this.usersService.updateUser(this.editingUser.id, this.editingUser).subscribe({
      next: () => {
        this.editingUser = null;
        this.loadUsers();
      },
      error: () => {
        this.error = 'Error actualizando usuario';
      }
    });
  }

  deleteUser(id: number) {
    if (!confirm('¿Eliminar usuario?')) return;

    // DEMO MODE
    if (this.demo.demoMode) {
      this.users = this.users.filter(u => u.id !== id);
      return;
    }

    // BACKEND REAL
    this.usersService.deleteUser(id).subscribe({
      next: () => this.loadUsers(),
      error: () => {
        this.error = 'Error eliminando usuario';
      }
    });
  }
}

/* ================= MOCK ================= */
const USERS_MOCK: User[] = [
  { id: 1, username: 'admin', role: 'admin' },
  { id: 2, username: 'usuario1', role: 'user' },
  { id: 3, username: 'usuario2', role: 'user' }
];
