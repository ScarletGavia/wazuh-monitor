import { RouterLink } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WazuhService } from '../../services/wazuh.service';
import { DemoModeService } from '../../services/demo-mode.component';

@Component({
  selector: 'app-agents-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './agents-list.component.html',
  styleUrls: ['./agents-list.component.css']
})
export class AgentsListComponent implements OnInit {

  agents: any[] = [];
  loading = true;
  error = false;

  constructor(
    private wazuhService: WazuhService,
    private demo: DemoModeService
  ) {}

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents(): void {

    // 🧪 DEMO MODE → mock directo
    if (this.demo.demoMode) {
      this.agents = AGENTS_MOCK;
      this.loading = false;
      return;
    }

    // 🔌 BACKEND REAL
    this.wazuhService.getAgents().subscribe({
      next: (res) => {
        this.agents = res?.data?.affected_items ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando agentes', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}

/* ================= MOCK ================= */
const AGENTS_MOCK = [
  { id: '001', name: 'agent-01', ip: '10.0.0.11', status: 'active', os: { name: 'Windows 10' } },
  { id: '002', name: 'agent-02', ip: '10.0.0.12', status: 'disconnected', os: { name: 'Ubuntu 22.04' } },
  { id: '003', name: 'agent-03', ip: '10.0.0.13', status: 'active', os: { name: 'Debian 11' } },
];
