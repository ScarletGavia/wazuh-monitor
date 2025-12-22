import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WazuhService } from '../../services/wazuh.service';

const MOCK_AGENTS = [
  { id: '001', name: 'agent-01', ip: '10.0.0.11' },
  { id: '002', name: 'agent-02', ip: '10.0.0.12' },
  { id: '003', name: 'agent-03', ip: '10.0.0.13' },
];
@Component({
  selector: 'app-agent-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-selector.component.html',
  styleUrls: ['./agent-selector.component.css']
})

export class AgentSelectorComponent implements OnInit {

  agents: any[] = [];
  loading = true;

  @Output() agentSelected = new EventEmitter<string>();

  constructor(private wazuhService: WazuhService) {}

  ngOnInit(): void {
    this.wazuhService.getAgents().subscribe({
      next: (res) => {
        this.agents = res.data.affected_items;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando agentes', err);
        this.agents = MOCK_AGENTS;
        this.loading = false;
      }
    });
  }

  onChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const id = select.value;

    if (id) {
      this.agentSelected.emit(id);
    }
  }
}
