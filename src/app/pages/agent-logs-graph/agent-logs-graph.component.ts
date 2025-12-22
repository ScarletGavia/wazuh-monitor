import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';


@Component({
  selector: 'app-agent-logs-graph',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './agent-logs-graph.component.html'
})
export class AgentLogsGraphComponent implements OnChanges {
  @Input() logs: any[] = [];

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Eventos',
        fill: true,
        tension: 0.4,
        borderColor: 'blue',
        backgroundColor: 'rgba(0, 0, 255, 0.3)',
      },
    ]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      ticks: {
        color: 'rgba(248,249,252,0.92)'
      },
      grid: {
        color: 'rgba(248,249,252,0.92)'
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        color: 'rgba(248,249,252,0.92)'
      }
    }
  }

  };

  ngOnChanges() {
    if (this.logs && this.logs.length > 0) {
      this.updateChart();
    }
  }

  updateChart() {
    // Suponiendo que quieres contar eventos por fecha/hora (por ejemplo por día o por hora)
    // Aquí agrupamos logs por fecha corta (día/hora) y contamos ocurrencias

    const counts: {[key: string]: number} = {};

    this.logs.forEach(log => {
      // Extraemos fecha en formato 'YYYY-MM-DD HH:00' para agrupar por hora
      const date = new Date(log['@timestamp']);
      const hourKey = date.getFullYear() + '-' + 
        String(date.getMonth() + 1).padStart(2, '0') + '-' +
        String(date.getDate()).padStart(2, '0') + ' ' +
        String(date.getHours()).padStart(2, '0') + ':00';

      counts[hourKey] = (counts[hourKey] || 0) + 1;
    });

    // Ordenamos las fechas
    const sortedKeys = Object.keys(counts).sort();

    this.lineChartData.labels = sortedKeys;
    this.lineChartData.datasets[0].data = sortedKeys.map(k => counts[k]);
  }
}
