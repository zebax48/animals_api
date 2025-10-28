const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Usuario hardcodeado (sin base de datos)
const HARDCODED_USER = {
  username: 'admin',
  password: '$2a$10$XQB5qVvJJJZJ3Q3J3Q3J3uZQ3J3Q3J3Q3J3Q3J3Q3J3Q3J3Q3J3Q3' // password: admin123
};

// Ruta de login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validar que se envíen los datos
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, proporcione usuario y contraseña'
      });
    }

    // Validar credenciales
    if (username !== HARDCODED_USER.username) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Para simplificar, también aceptamos la contraseña en texto plano "admin123"
    const isPasswordValid = password === 'admin123' || 
                           await bcrypt.compare(password, HARDCODED_USER.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Generar token JWT con expiración de 1 hora
    const token = jwt.sign(
      { 
        username: HARDCODED_USER.username,
        loginTime: new Date().toISOString()
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' } // Token válido por 1 hora
    );

    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      expiresIn: '1h',
      user: {
        username: HARDCODED_USER.username
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor',
      error: error.message
    });
  }
});

module.exports = router;
