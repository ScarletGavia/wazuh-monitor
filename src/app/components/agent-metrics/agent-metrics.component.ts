import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { WazuhService } from '../../services/wazuh.service';
import Chart from 'chart.js/auto';

const MOCK_METRICS_BY_AGENT: any = {
  '001': {
    hardware: { cpu: { name: 'Intel(R) Xeon(R)', cores: 4, mhz: 2400 }, ram: { total: 8_388_608, free: 3_145_728, usage: 62 } },
    os: { os: { name: 'Ubuntu', version: '22.04' }, architecture: 'x86_64', release: '5.15.0' }
  },
  '002': {
    hardware: { cpu: { name: 'AMD Ryzen 5', cores: 6, mhz: 3600 }, ram: { total: 16_777_216, free: 9_437_184, usage: 44 } },
    os: { os: { name: 'Windows', version: '11' }, architecture: 'x86_64', release: '10.0.22631' }
  },
  '003': {
    hardware: { cpu: { name: '—', cores: '—', mhz: '—' }, ram: { total: 0, free: 0, usage: 0 } },
    os: { os: { name: '—', version: '—' }, architecture: '—', release: '—' }
  },
};

@Component({
  selector: 'app-agent-metrics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-metrics.component.html',
  styleUrls:['./agent-metrics.component.css']
})
export class AgentMetricsComponent implements OnChanges, OnDestroy {

  @Input() agentId!: string;

  loading = false;
  metrics: any = null;
  error: string | null = null;

  public cpuChart:any;
  public ramChart: any;

  private refreshSub?: Subscription;

  constructor(private wazuhService: WazuhService) {}

  // 👇 SOLO para cambios de agente
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['agentId'] && this.agentId) {
      this.loadMetrics(true);
      this.stopAutoRefresh();

      this.refreshSub = interval(30000).subscribe(() => {
        this.loadMetrics(false);
      });
    }
  }

  loadMetrics(showLoading: boolean = true): void {
    if (showLoading) {
      this.loading = true;
      this.metrics = null;
    }

    this.error = null;

    this.wazuhService.getAgentMetrics(this.agentId).subscribe({
      next: (res) => {
        this.metrics = res;
        this.loading = false;

        // 🔥 crear gráficos cuando llegan los datos
        setTimeout(() => {
          this.createCpuChart();
          this.createRamChart();
        });
      },
      error: (err) => {
        console.error('Error cargando métricas', err);
        this.error = 'No se pudieron cargar las métricas';
        this.metrics= MOCK_METRICS_BY_AGENT[this.agentId]?? MOCK_METRICS_BY_AGENT['001'];
        this.loading = false;
      }
    });
  }

  stopAutoRefresh(): void {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
      this.refreshSub = undefined;
    }
  }

  ngOnDestroy(): void {
    this.stopAutoRefresh();
    this.cpuChart?.destroy();
    this.ramChart?.destroy();
  }

  // ======================
  // CHARTS
  // ======================

  createCpuChart(): void {
    const cpu = this.metrics?.hardware?.cpu;
    if (!cpu) return;

    this.cpuChart?.destroy();

    this.cpuChart = new Chart('cpuChart', {
      type: 'doughnut',
      data: {
        labels: ['Cores'],
        datasets: [{
          data: [cpu.cores],
          backgroundColor: ['#0d6efd']
        }]
      },
      options: {
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  createRamChart(): void {
    const ram = this.metrics?.hardware?.ram;
    if (!ram) return;

    const used = ram.total - ram.free;

    this.ramChart?.destroy();

    this.ramChart = new Chart('ramChart', {
      type: 'doughnut',
      data: {
        labels: ['Usada', 'Libre'],
        datasets: [{
          data: [used, ram.free],
          backgroundColor: ['#dc3545', '#198754']
        }]
      },
      options: {
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}
