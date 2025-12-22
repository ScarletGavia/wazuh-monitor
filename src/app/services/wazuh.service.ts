import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { DemoModeService } from './demo-mode.component';
/*
@Injectable({
  providedIn: 'root'
})
export class WazuhService {

  private apiUrl = 'http://10.46.183.59:3000/api/wazuh';
  //private apiUrl = 'http://146.83.102.23:3000/api/wazuh';

  constructor(private http: HttpClient) {}

  // ==========================
  // AGENTES
  // ==========================
  getDashboardSummary() {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }
  

  getAgents(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/agents`);
  }

  getAgentById(agentId: string): Observable<any> {
    return this.getAgents().pipe(
      map(res => {
        const agents = res?.data?.affected_items ?? [];
        return {
          data: {
            affected_items: agents.filter(
              (agent: any) => agent.id === agentId
            )
          }
        };
      })
    );
  }

  // ==========================
  // SYSCOLLECTOR
  // ==========================

  getAgentSyscollectorOS(agentId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/syscollector/${agentId}/os`
    );
  }

  getAgentCPU(agentId: string) {
    return this.http.get<any>(`${this.apiUrl}/agents/${agentId}/cpu`);
  }
  
  getAgentMetrics(agentId: string) {
    return this.http.get<any>(
      `${this.apiUrl}/agents/${agentId}/metrics`
    );
  }
  
  
  getAgentFiles(agentId: string) {
    return this.http.get<any>(
      `${this.apiUrl}/syscollector/${agentId}/files`
    );
  }
  
  getAgentLogs(agentId: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/agents/${agentId}/logs`
    );
  }
  getAlerts(agentId?: string): Observable<any> {
    const url = agentId
      ? `${this.apiUrl}/alerts?agentId=${agentId}`
      : `${this.apiUrl}/alerts`;
    return this.http.get(url);
  }
  getMitreData() {
    return this.http.get<any>('${this.apiUrl}/mitre');
  //  return this.http.get<any>(`${this.apiUrl}/mitre`);

  }
}
  */

  @Injectable({ providedIn: 'root' })
  export class WazuhService {
  
    private apiUrl = environment.apiUrl;
  
    constructor(
      private http: HttpClient,
      private demo: DemoModeService
    ) {}
  
    // ==========================
    // DASHBOARD
    // ==========================
    getDashboardSummary(): Observable<any> {
      if (this.demo.demoMode) {
        return of(DASHBOARD_SUMMARY_MOCK);
      }
      return this.http.get(`${this.apiUrl}/dashboard`);
    }
  
    // ==========================
    // AGENTES
    // ==========================
    getAgents(): Observable<any> {
      if (this.demo.demoMode) {
        return of(AGENTS_MOCK);
      }
      return this.http.get<any>(`${this.apiUrl}/agents`);
    }
  
    getAgentById(agentId: string): Observable<any> {
      return this.getAgents().pipe(
        map(res => {
          const agents = res?.data?.affected_items ?? [];
          return {
            data: { affected_items: agents.filter((a: any) => a.id === agentId) }
          };
        })
      );
    }
  
    // ==========================
    // MÉTRICAS
    // ==========================
    getAgentMetrics(agentId: string): Observable<any> {
      if (this.demo.demoMode) {
        return of(AGENT_METRICS_MOCK(agentId));
      }
      return this.http.get<any>(`${this.apiUrl}/agents/${agentId}/metrics`);
    }
  
    // ==========================
    // SYSCOLLECTOR
    // ==========================
    getAgentSyscollectorOS(agentId: string): Observable<any> {
      if (this.demo.demoMode) {
        return of(SYSCOLLECTOR_OS_MOCK(agentId));
      }
      return this.http.get<any>(`${this.apiUrl}/syscollector/${agentId}/os`);
    }
  
    getAgentFiles(agentId: string): Observable<any> {
      if (this.demo.demoMode) {
        return of(SYSCOLLECTOR_FILES_MOCK(agentId));
      }
      return this.http.get<any>(`${this.apiUrl}/syscollector/${agentId}/files`);
    }
  
    // ==========================
    // LOGS / ALERTS
    // ==========================
    getAgentLogs(agentId: string): Observable<any[]> {
      if (this.demo.demoMode) {
        return of(AGENT_LOGS_MOCK(agentId));
      }
      return this.http.get<any[]>(`${this.apiUrl}/agents/${agentId}/logs`);
    }
  
    getAlerts(agentId?: string): Observable<any> {
      if (this.demo.demoMode) {
        return of(ALERTS_MOCK(agentId));
      }
      const url = agentId
        ? `${this.apiUrl}/alerts?agentId=${agentId}`
        : `${this.apiUrl}/alerts`;
      return this.http.get(url);
    }
  
    // ==========================
    // MITRE
    // ==========================
    getMitreData(): Observable<any> {
      if (this.demo.demoMode) {
        return of(MITRE_MOCK);
      }
      return this.http.get<any>(`${this.apiUrl}/mitre`);
    }
  }
  
  /* ==========================
     MOCKS BÁSICOS (ejemplo)
     Reemplázalos con los tuyos reales si ya los tienes
  ========================== */
  
  const DASHBOARD_SUMMARY_MOCK = { ok: true };
  
  const AGENTS_MOCK = {
    data: {
      affected_items: [
        { id: '001', name: 'Agent-001', ip: '192.168.1.10', status: 'active', os: { name: 'Windows', version: '10' } },
        { id: '002', name: 'Agent-002', ip: '192.168.1.11', status: 'disconnected', os: { name: 'Ubuntu', version: '22.04' } },
      ]
    }
  };
  
  const AGENT_METRICS_MOCK = (id: string) => ({
    hardware: {
      cpu: { name: 'Mock CPU', cores: 4, mhz: 2600 },
      ram: { total: 8 * 1024 * 1024, free: 2 * 1024 * 1024, usage: 75 }
    },
    os: { os: { name: 'MockOS', version: '1.0' }, architecture: 'x64', release: 'mock-kernel' },
    agentId: id
  });
  
  const SYSCOLLECTOR_OS_MOCK = (id: string) => ({ agentId: id, os: { name: 'MockOS', version: '1.0' } });
  const SYSCOLLECTOR_FILES_MOCK = (id: string) => ({ agentId: id, items: [] });
  
  const AGENT_LOGS_MOCK = (id: string) => ([
    { '@timestamp': new Date().toISOString(), rule: { level: 7, id: '100001', description: `Evento mock para agente ${id}` } },
    { '@timestamp': new Date().toISOString(), rule: { level: 5, id: '100002', description: `Otro evento mock para agente ${id}` } },
  ]);
  
  const ALERTS_MOCK = (id?: string) => ({
    agentId: id ?? null,
    total: 2,
    items: [
      { id: 'a1', level: 7, desc: 'Alerta mock 1' },
      { id: 'a2', level: 10, desc: 'Alerta mock 2' }
    ]
  });
  
  const MITRE_MOCK = {
    data: [
      { key: 'T1059', doc_count: 42, tactic: 'Execution', name: 'Command and Scripting Interpreter' },
      { key: 'T1027', doc_count: 30, tactic: 'Defense Evasion', name: 'Obfuscated/Compressed Files and Information' },
    ]
  };
  

