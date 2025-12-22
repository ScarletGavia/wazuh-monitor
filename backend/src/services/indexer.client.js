const { Client } = require('@opensearch-project/opensearch');
const https = require('https');

const client = new Client({
  node: process.env.ELASTIC_URL,
  auth: {
    username: process.env.ELASTIC_USER,
    password: process.env.ELASTIC_PASS
  },
  ssl: {
    rejectUnauthorized: false
  },
   agent: new https.Agent({ rejectUnauthorized: false })
});

module.exports = client;
