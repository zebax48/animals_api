const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del animal es obligatorio'],
    trim: true
  },
  raza: {
    type: String,
    required: [true, 'La raza es obligatoria'],
    trim: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria'],
    trim: true
  },
  urlImagen: {
    type: String,
    default: 'https://via.placeholder.com/300x300.png?text=Animal'
  },
  peso: {
    type: Number,
    required: [true, 'El peso es obligatorio'],
    min: [0, 'El peso no puede ser negativo']
  },
  altura: {
    type: Number,
    required: [true, 'La altura es obligatoria'],
    min: [0, 'La altura no puede ser negativa']
  },
  edad: {
    type: Number,
    min: [0, 'La edad no puede ser negativa']
  },
  habitat: {
    type: String,
    enum: ['terrestre', 'acuático', 'aéreo', 'anfibio'],
    default: 'terrestre'
  },
  especie: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Animal', animalSchema);
