const express = require('express');
const router = express.Router();

const { verifyToken, isAdmin } = require('../middlewares/auth.middleware');
const usersService = require('../services/users.service');

// Crear usuario (SOLO ADMIN)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const user = await usersService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar usuarios (SOLO ADMIN)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  const users = await usersService.getUsers();
  res.json(users);
});

// Eliminar usuario (SOLO ADMIN)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  await usersService.deleteUser(req.params.id);
  res.json({ message: 'Usuario eliminado' });
});

module.exports = router;
