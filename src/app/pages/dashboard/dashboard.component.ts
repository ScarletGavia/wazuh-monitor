import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgentSelectorComponent } from '../../components/agent-selector/agent-selector.component';
import { AgentMetricsComponent } from '../../components/agent-metrics/agent-metrics.component';

import { DASHBOARD_MOCK } from './dashboard.mock';
import { DemoModeService } from '../../services/demo-mode.component';
import { WazuhService } from '../../services/wazuh.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    AgentSelectorComponent,
    AgentMetricsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  data: any = null;
  selectedAgentId: string | null = null;
  loading = false;
  error = false;

  constructor(
    private demo: DemoModeService,
    private wazuh: WazuhService
  ) {}

  ngOnInit(): void {

    // 🧪 DEMO MODE
    if (this.demo.demoMode) {
      this.data = DASHBOARD_MOCK;
      return;
    }

    // 🔌 BACKEND REAL
    this.loading = true;
    this.wazuh.getDashboardSummary().subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando dashboard', err);
        this.error = true;
        this.loading = false;
      }
    });
  }

  onAgentSelected(agentId: string) {
    this.selectedAgentId = agentId;
    console.log('Agente seleccionado:', agentId);
  }
}
