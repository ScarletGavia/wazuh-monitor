const express = require('express');
const router = express.Router();
const wazuhService = require('../services/wazuh.service');
const https = require('https');
const axios = require('axios')
const alertsService = require('../services/alerts.service');
const mitreService = require('../services/mitre.service');
const { verifyToken, isAdmin } = require('../middlewares/auth.middleware');
const { createUser } = require('../services/users.service');

const httpsAgent = new https.Agent({
  rejectUnauthorized: false
});

console.log('✅ wazuh.routes.js CARGADO');
router.post('/users', verifyToken, isAdmin,
  async (req, res) => {
    try {
      const { username, password, role } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Faltan datos' });
      }

      const user = await createUser({ username, password, role });

      res.status(201).json({
        message: 'Usuario creado correctamente',
        user
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

router.get('/agents',verifyToken, async (req, res) => {
  try {
    const data = await wazuhService.getAgents();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: 'Error connecting to Wazuh',
      detail: error.message
    });
  }
});

router.get('/alerts', verifyToken, async (req, res) => {
  try {
    const alerts = await alertsService.getAlerts();
    res.json({ data });
  } catch (error) {
    res.status(500).json({
      error: 'Error getting alerts',
      detail: error.message
    });
  }
});

router.get('/agents/:id/syscollector', verifyToken, async (req, res) => {
  try {
    const data = await wazuhService.getAgentSyscollector(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: 'Error obteniendo syscollector',
      detail: error.message
    });
  }
});

router.get('/agents/:id/metrics', verifyToken, async (req, res) => {
  try {
    const data = await wazuhService.getAgentMetrics(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/agents/:id/logs', verifyToken, async (req, res) => {
  console.log('✅ wazuh.routes.js CARGADO');
  const agentId = req.params.id;

  try {
    const response = await axios.post(
      `${process.env.OPENSEARCH_URL}/wazuh-alerts-*/_search`,
      {
        size: 100,
	sort:[{ "@timestamp": { order:"desc" } }],
        query: {
          bool: {
            must: [
              { term: { "agent.id": agentId } },
            ]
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

    const logs = response.data.hits.hits.map(hit => hit._source);
    res.json(logs);

  } catch (error) {
    console.error('ERROR OPENSEARCH', error.message);
    res.status(500).json({ error: 'Error obteniendo logs' });
  }
});

router.get('/agents/:id/logs-history', verifyToken, async (req, res) => {
  try {
    const data = await wazuhService.getAgentLogsHistory(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo logs históricos' });
  }
});


router.get('/agents/:id/mitre', verifyToken, async (req, res) => {
  try {
    const data = await wazuhService.getAgentMitre(req.params.id);
    res.json(data);
  } catch (error) {
  console.error('MITRE ERROR FULL:', error.response?.data || error);
  res.status(500).json({
    error: 'Error obteniendo MITRE ATT&CK',
    detail: error.message
  });
}
});

router.get('/mitre', verifyToken, async (req, res) => {
  try {
    console.log('🔥 ENTRANDO A /mitre');
    const data = await mitreService.getMitreMatrix();
    console.log('📌 MITRE DATA:', data);
    res.json({ data });
  } catch (error) {
    console.error('❌ MITRE ERROR REAL:', error.response?.data || error);
    console.error('Mitre ERROR:',error);
    res.status(500).json({
      error: 'Error getting MITRE',
      detail: error.message
    });
  }
});

module.exports = router;
