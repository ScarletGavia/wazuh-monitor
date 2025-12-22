export const DASHBOARD_MOCK = {
    kpis: [
      { label: 'Agentes', value: 42 },
      { label: 'Alertas', value: 7 },
      { label: 'Conectados', value: 38 },
      { label: 'Desconectados', value: 4 },
    ],
    recentAlerts: [
      { time: '10:12', agent: 'agent-01', level: 'High', message: 'Suspicious login attempt' },
      { time: '10:05', agent: 'agent-07', level: 'Medium', message: 'Multiple failed SSH logins' },
      { time: '09:54', agent: 'agent-12', level: 'Low', message: 'New process detected' },
    ],
    agents: [
      { id: 1, name: 'agent-01', ip: '10.0.0.11', status: 'online' },
      { id: 2, name: 'agent-02', ip: '10.0.0.12', status: 'online' },
      { id: 3, name: 'agent-03', ip: '10.0.0.13', status: 'offline' },
    ],
  };
  