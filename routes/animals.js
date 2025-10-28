const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');
const authMiddleware = require('../middleware/auth');

// Aplicar middleware de autenticación a todas las rutas
router.use(authMiddleware);

// GET /api/animals - Obtener todos los animales
router.get('/', async (req, res) => {
  try {
    const animals = await Animal.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: animals.length,
      data: animals
    });
  } catch (error) {
    console.error('Error al obtener animales:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los animales',
      error: error.message
    });
  }
});

// GET /api/animals/:id - Obtener un animal por ID
router.get('/:id', async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    res.json({
      success: true,
      data: animal
    });
  } catch (error) {
    console.error('Error al obtener el animal:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el animal',
      error: error.message
    });
  }
});

// POST /api/animals - Crear un nuevo animal
router.post('/', async (req, res) => {
  try {
    const animal = new Animal(req.body);
    await animal.save();

    res.status(201).json({
      success: true,
      message: 'Animal creado exitosamente',
      data: animal
    });
  } catch (error) {
    console.error('Error al crear animal:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error al crear el animal',
      error: error.message
    });
  }
});

// PUT /api/animals/:id - Actualizar un animal
router.put('/:id', async (req, res) => {
  try {
    const animal = await Animal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { 
        new: true, 
        runValidators: true 
      }
    );

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Animal actualizado exitosamente',
      data: animal
    });
  } catch (error) {
    console.error('Error al actualizar animal:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error al actualizar el animal',
      error: error.message
    });
  }
});

// DELETE /api/animals/:id - Eliminar un animal
router.delete('/:id', async (req, res) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Animal eliminado exitosamente',
      data: animal
    });
  } catch (error) {
    console.error('Error al eliminar animal:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el animal',
      error: error.message
    });
  }
});

module.exports = router;
