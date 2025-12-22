import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(public auth: AuthService, private router: Router) {}
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  goToUsers() {
    this.router.navigate(['/users']);
  }
  
}
