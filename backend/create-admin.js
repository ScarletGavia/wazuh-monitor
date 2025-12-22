const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, 'data/users.json');

const users = fs.existsSync(USERS_FILE)
  ? JSON.parse(fs.readFileSync(USERS_FILE))
  : [];

const hash = bcrypt.hashSync('admin123', 10);

users.push({
  id: 1,
  username: 'admin',
  password: hash,
  role: 'admin'
});

fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

console.log('✅ Usuario admin creado');
