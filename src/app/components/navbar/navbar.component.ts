import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  role = localStorage.getItem('userRole');

  logout() {
    localStorage.clear();
    window.location.href = '/';
  }
}
