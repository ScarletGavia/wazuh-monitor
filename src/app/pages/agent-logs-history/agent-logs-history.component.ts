import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WazuhService } from '../../services/wazuh.service';
import {CommonModule, DatePipe } from '@angular/common'; 
import { AgentLogsGraphComponent } from '../agent-logs-graph/agent-logs-graph.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agent-logs-history',
  standalone: true,
  imports: [DatePipe, CommonModule, FormsModule, AgentLogsGraphComponent],
  templateUrl: './agent-logs-history.component.html',
  styleUrls:['./agent-logs-history.component.css']
})

export class AgentLogsHistoryComponent implements OnInit {
  agentId!: string;
  logsHistory: any[] = [];
  logs: any[] = [];
  filteredLogs: any[] = [];
  selectedLevel = '';
  searchText = '';
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute, 
    private wazuhService: WazuhService) {}

  ngOnInit() {
    this.agentId = this.route.snapshot.paramMap.get('id') || '';
    if (this.agentId) {
      this.loadLogs(this.agentId);
    } else {
      this.error = 'No se encontró ID de agente';
      this.loading = false;
    }
  }

  loadLogs(id: string) {
    this.wazuhService.getAgentLogs(id).subscribe({
      next: (data) => {
        this.logs = data;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar logs';
        this.loading = false;
      }
    });
  }
  applyFilters() {
    this.filteredLogs = this.logs.filter(log => {

      const levelMatch =
        !this.selectedLevel ||
        log.rule?.level == this.selectedLevel;

      const textMatch =
        !this.searchText ||
        JSON.stringify(log).toLowerCase().includes(this.searchText.toLowerCase());

      return levelMatch && textMatch;
    });
  }

}
