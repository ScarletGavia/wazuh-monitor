import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { DemoModeService } from '../../services/demo-mode.component';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls:['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  demoMode = false;
  constructor(
   // private http: HttpClient,
   private auth: AuthService,
   private router: Router,
   private demo: DemoModeService
  ) {
    this.demoMode = this.demo.demoMode;
    this.demo.demoMode$.subscribe(v => this.demoMode = v);
  }

  toggleDemo() {
    this.demo.toggle();
    // para que todo tome el modo inmediatamente (services, guards, etc.)
    window.location.reload();
  }

  async login() {
    this.error = '';
    const ok = await this.auth.login(this.username, this.password);

    if (ok) {
      this.router.navigate(['/home']);
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }
}
