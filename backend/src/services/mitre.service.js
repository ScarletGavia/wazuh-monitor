const indexer = require('./indexer.client');

async function getMitreMatrix() {
  const response = await indexer.search({
    index: 'wazuh-alerts-*',
    size: 0,
    body: {
      query: {
        exists: {
          field: 'rule.mitre.id'
        }
      },
      aggs: {
        mitre_ids: {
          terms: {
            field: 'rule.mitre.id',
            size: 200
          }
        }
      }
    }
  });

  return response.body.aggregations.mitre_ids.buckets;
}

module.exports = {
  getMitreMatrix
};

