import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { WazuhService } from '../../services/wazuh.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [NavbarComponent, NgFor],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  servers: any[] = [];

  constructor(private wazuh: WazuhService) {}

  ngOnInit() {
    this.wazuh.getServers().subscribe({
      next: s => this.servers = s
    });
  }

  restart(id: string) {
    if (!confirm("¿Deseas reiniciar este servidor?")) return;

    this.wazuh.restartServer(id).subscribe({
      next: () => alert("Servidor reiniciado"),
      error: () => alert("Error al reiniciar")
    });
  }
}
