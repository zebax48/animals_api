require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Conectar a la base de datos
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🐾 Bienvenido a la API de Animales',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login'
      },
      animals: {
        getAll: 'GET /api/animals',
        getOne: 'GET /api/animals/:id',
        create: 'POST /api/animals',
        update: 'PUT /api/animals/:id',
        delete: 'DELETE /api/animals/:id'
      }
    },
    credentials: {
      username: 'admin',
      password: 'admin123'
    },
    note: 'Todas las rutas de animales requieren autenticación JWT'
  });
});

// Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/animals', require('./routes/animals'));

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📚 Documentación disponible en http://localhost:${PORT}`);
});
