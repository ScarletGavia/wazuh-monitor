const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');

const USERS_FILE = path.join(__dirname, '../../data/users.json');
let users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));

function getUsers() {
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
}
function findByUsername(username) {
  const list = getUsers();
  return list.find(u => u.username === username) || null;
}
function saveUsers(updatedUsers) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}
async function createUser({ username, password, role }) {
  const users = getUsers();

  const exists = users.find(u => u.username === username);
  if (exists) {
    throw new Error('Usuario ya existe');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    username,
    password: hashedPassword,
    role
  };
users.push(newUser);
  saveUsers(users);

  return {
    id: newUser.id,
    username: newUser.username,
    role: newUser.role
  };
}

function deleteUser(userId) {
  const users = getUsers();

  const index = users.findIndex(u => u.id === userId);
  if (index === -1) {
    return null;
  }

  const deletedUser = users[index];
  users.splice(index, 1);
  saveUsers(users);

  return deletedUser;
}
function updateUser(id, data) {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;

  if (data.username) {
    users[index].username = data.username;
  }

  if (data.password) {
    users[index].password = bcrypt.hashSync(data.password, 10);
  }

  if (data.role) {
    users[index].role = data.role;
  }

  saveUsers();

  return {
    id: users[index].id,
    username: users[index].username,
    role: users[index].role
  };
}


module.exports = {
  getUsers,
  findByUsername,
  createUser,
  deleteUser,
  updateUser,

};
