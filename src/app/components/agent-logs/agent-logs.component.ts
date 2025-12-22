import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-agent-logs',
  templateUrl: './agent-logs.component.html',
  styleUrls: ['./agent-logs.component.css']
})
export class AgentLogsComponent implements OnInit {
  agentId: string = '';
  logs: any[] = [];
  error: string = '';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.agentId = this.route.snapshot.paramMap.get('id') || '';
    this.fetchLogs();
  }

  fetchLogs() {
    this.http.get<any[]>(`http://localhost:3000/api/wazuh/agents/${this.agentId}/logs`)
      .subscribe({
        next: data => this.logs = data,
        error: err => this.error = 'Error cargando logs'
      });
  }
}
