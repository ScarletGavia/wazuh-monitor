import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = [
    { id: 1, username: 'admin', password: 'Admin123!', role: 'admin' },
    { id: 2, username: 'viewer', password: 'Viewer123!', role: 'viewer' },
  ];

  private usersSubject = new BehaviorSubject(this.users);

  getUsers(): Observable<any[]> {
    return this.usersSubject.asObservable();
  }

  getUser(id: number): Observable<any> {
    const user = this.users.find((u) => u.id === id);
    return of(user);
  }

  addUser(user: any): void {
    user.id = this.users.length + 1;
    this.users.push(user);
    this.usersSubject.next(this.users);
  }

  updateUser(user: any): void {
    const index = this.users.findIndex((u) => u.id === user.id);
    if (index !== -1) {
      this.users[index] = user;
      this.usersSubject.next(this.users);
    }
  }

  deleteUser(id: number): void {
    this.users = this.users.filter((u) => u.id !== id);
    this.usersSubject.next(this.users);
  }
}
