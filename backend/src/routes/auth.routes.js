const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usersService = require('../services/users.service');
const { verifyToken, isAdmin } = require('../middlewares/auth.middleware');
const { getUsers, deleteUser, updateUser } = require('../services/users.service');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Faltan credenciales' });
  }

  const user = usersService.findByUsername(username);
  if (!user) {
    return res.status(401).json({ error: 'Usuario no válido' });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: 'Contraseña incorrecta' });
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  });
});

 router.get('/admin/check', verifyToken, isAdmin, (req, res) => {
  res.json({ ok: true,
    message: 'Acceso permitido: eres ADMIN',
    user: req.user
  });
});
router.post('/users', verifyToken, isAdmin, async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({ error: 'Faltan datos' });
    }

    const user = await usersService.createUser({ username, password, role });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/users', verifyToken, isAdmin, (req, res) => {
  const users = getUsers();

  const safeUsers = users.map(u => ({
    id: u.id,
    username: u.username,
    role: u.role
  }));

  res.json(safeUsers);
});
router.delete('/users/:id', verifyToken, isAdmin, (req, res) => {
  const userId = parseInt(req.params.id);

  if (req.user.id === userId) {
    return res.status(400).json({
      error: 'No puedes eliminar tu propio usuario'
    });
  }

  if (userId === 1) {
    return res.status(400).json({
      error: 'No se puede eliminar el administrador principal'
    });
  }

  const deleted = deleteUser(userId);

  if (!deleted) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  res.json({
    message: 'Usuario eliminado correctamente',
    user: {
      id: deleted.id,
      username: deleted.username,
      role: deleted.role
    }
  });
});

router.put( '/users/:id', verifyToken, isAdmin, (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateUser(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({
      message: 'Usuario actualizado correctamente',
      user: updated
    });
  }
);


module.exports = router;
