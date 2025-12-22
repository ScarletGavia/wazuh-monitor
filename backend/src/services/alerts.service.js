const axios = require('axios');
const https = require('https');

const ES_URL = process.env.ELASTIC_URL;
const ES_USER = process.env.ELASTIC_USER;
const ES_PASS = process.env.ELASTIC_PASS;

const api = axios.create({
  baseURL: ES_URL,
  httpsAgent: new https.Agent({
    rejectUnauthorized: false   // 👈 CLAVE
  }),
  auth: {
    username: ES_USER,
    password: ES_PASS
  }
});

async function getAlerts() {
  const response = await api.get('/wazuh-alerts-*/_search', {
    params: {
      size: 500
    }
  });
  return response.data.hits.hits;
}

async function getMitre() {
  const alerts = await getAlerts();

  const mitreMap = {};

  alerts.forEach(alert => {
    const mitre = alert._source?.rule?.mitre;
    if (Array.isArray(mitre)) {
      mitre.forEach(tactic => {
        mitreMap[tactic] = (mitreMap[tactic] || 0) + 1;
      });
    }
  });

  return mitreMap;
}


async function getMitreStats() {
  const response = await api.post('/wazuh-alerts-*/_search', {
    size: 0,
    query: {
      exists: { field: "rule.mitre.id" }
    },
    aggs: {
      tactics: {
        terms: {
          field: "rule.mitre.tactic.keyword",
          size: 20
        },
        aggs: {
          techniques: {
            terms: {
              field: "rule.mitre.id.keyword",
              size: 50
            }
          }
        }
      }
    }
  });

  return response.data.aggregations.tactics.buckets;
}

module.exports = {
	getAlerts,
	getMitre,
	getMitreStats };

