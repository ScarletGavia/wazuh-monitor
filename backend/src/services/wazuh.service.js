const axios = require('axios');
const https = require('https');

const WAZUH_API_URL = process.env.WAZUH_API_URL;
const WAZUH_USER = process.env.WAZUH_API_USER;
const WAZUH_PASSWORD = process.env.WAZUH_API_PASS;

const api = axios.create({
  baseURL: WAZUH_API_URL,
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});

// ==========================
// AUTH
// ==========================
async function login() {
  const response = await api.post(
    '/security/user/authenticate',
    {},
    {
      auth: {
        username: WAZUH_USER,
        password: WAZUH_PASSWORD
      }
    }
  );

  return response.data.data.token;
}

// ==========================
// AGENTS
// ==========================
async function getAgents() {
  const token = await login();

  const response = await api.get('/agents', {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
}

async function getAgentById(agentId) {
  const token = await login();

  const response = await api.get(`/agents/${agentId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
}

// ==========================
// METRICS (syscollector)
// ==========================
async function getAgentMetrics(agentId) {
  const token = await login();

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const [hardware, os, files] = await Promise.all([
    api.get(`/syscollector/${agentId}/hardware`, { headers }).catch(() => null),
    api.get(`/syscollector/${agentId}/os`, { headers }).catch(() => null),
    api.get(`/syscollector/${agentId}/files`, { headers }).catch(() => null)
  ]);

  return {
    hardware: hardware?.data?.data?.affected_items?.[0] || null,
    os: os?.data?.data?.affected_items?.[0] || null,
    disk: files?.data?.data?.affected_items || []
  };
}

async function getAgentLogs(agentId, hours = 24) {
  const token = await login();

  const response = await api.get('/events', {
    headers: {
      Authorization: `Bearer ${token}`
    },
    params: {
      'agent.id': agentId,
      timeframe: `${hours}h`,
      limit: 5000
    }
  });

  return response.data.data.affected_items;
}

async function getAgentLogsHistory(agentId) {
  const response = await axios.post(
    `${process.env.OPENSEARCH_URL}/wazuh-alerts-*/_search`,
    {
      size: 0,  // no traer docs, solo agregados
      query: {
        bool: {
          must: [{ term: { "agent.id": agentId } }]
        }
      },
      aggs: {
        logs_over_time: {
          date_histogram: {
            field: "@timestamp",
            calendar_interval: "day"
          },
          aggs: {
            level_count: {
              terms: {
                field: "rule.level"
              }
            }
          }
        }
      }
    },
    {
      auth: {
        username: process.env.OPENSEARCH_USER,
        password: process.env.OPENSEARCH_PASS
      },
      httpsAgent
    }
  );

  return response.data.aggregations.logs_over_time.buckets;
}

async function getAgentMitre(agentId) {
  const response = await axios.post(
    `${process.env.OPENSEARCH_URL}/wazuh-alerts-*/_search`,
    {
      size: 0,
      query: {
        bool: {
          must: [
            { term: { "agent.id": agentId } },
            { exists: { field: "rule.mitre.id" } }
          ]
        }
      },
      aggs: {
        tactics: {
          terms: {
            field: "rule.mitre.tactic.keyword",
            size: 10
          }
        },
        techniques: {
          terms: {
            field: "rule.mitre.id.keyword",
            size: 15
          }
        },
        timeline: {
          date_histogram: {
            field: "@timestamp",
            calendar_interval: "day"
          }
        }
      }
    },
    {
      auth: {
        username: process.env.OPENSEARCH_USER,
        password: process.env.OPENSEARCH_PASS
      },
      httpsAgent: new (require('https').Agent)({ rejectUnauthorized: false })
    }
  );

  return {
    tactics: response.data.aggregations.tactics.buckets,
    techniques: response.data.aggregations.techniques.buckets,
    timeline: response.data.aggregations.timeline.buckets
  };
}

async function getAlerts(limit = 50) {
  const token = await login();

  const response = await api.get('/alerts', {
    headers: {
      Authorization: `Bearer ${token}`
    },
    params: {
      limit
    }
  });
  return response.data;
}

module.exports = {
  getAgents,
  getAgentById,
  getAgentMetrics,
  getAgentLogs,
  getAgentMitre,
  getAlerts
};
