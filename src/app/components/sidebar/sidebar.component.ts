import { Component,Input, EventEmitter,Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})

export class SidebarComponent {
  
  @Input() collapsed: boolean = false;  // Recibe el estado colapsado desde el padre
  @Output() toggle = new EventEmitter<boolean>();

  constructor( private auth: AuthService, private router: Router ) {}

  get isAdmin() {
    return this.auth.isAdmin();
  } 

  toggleSidebar() {
    this.toggle.emit(!this.collapsed);
  }
  
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
