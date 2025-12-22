require('dotenv').config({ path: '/opt/wazuh-backend/.env' });
const express = require('express');
const cors = require('cors');
const app = express();
const usersRoutes = require('./routes/users.routes');

app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

app.use(express.json());

const wazuhRoutes = require('./routes/wazuh.routes');
const authRoutes = require('./routes/auth.routes');
const { requireAuth } = require('./middlewares/auth.middleware');
app.use('/api/users', usersRoutes);
app.get('/', (req, res) => {
  res.json({ status: 'Wazuh backend running' });
});
app.use('/api/wazuh', wazuhRoutes);
app.use('/api/auth', authRoutes);
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Wazuh backend escuchando en el puerto ${PORT} (all interfaces)`);
});

