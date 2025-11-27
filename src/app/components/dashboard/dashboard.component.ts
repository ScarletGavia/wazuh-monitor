import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, NgFor,NgIf],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {

  vistaSeleccionada: string = 'todos';
  indiceServer: number = 0;

  servers = [
    { name: 'Servidor 1', status: 'OK' },
    { name: 'Servidor 2', status: 'OK' },
    { name: 'Servidor 3', status: 'Advertencia' },
    { name: 'Servidor 4', status: 'Crítico' },
  ];

}
