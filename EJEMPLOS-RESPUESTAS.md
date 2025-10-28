# 📝 Ejemplos de Respuestas de la API

## ✅ Respuestas Exitosas

### 1. Login Exitoso
**Request:** `POST /api/auth/login`
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwibG9naW5UaW1lIjoiMjAyNC0xMi0wMVQxNTozMDowMC4wMDBaIiwiaWF0IjoxNzMzMDYzNDAwLCJleHAiOjE3MzMwNjcwMDB9.abc123xyz",
  "expiresIn": "1h",
  "user": {
    "username": "admin"
  }
}
```

---

### 2. Crear Animal
**Request:** `POST /api/animals`
```json
{
  "nombre": "Max",
  "raza": "Labrador",
  "descripcion": "Perro muy amigable y juguetón",
  "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
  "peso": 30.5,
  "altura": 60,
  "edad": 3,
  "habitat": "terrestre",
  "especie": "Canis lupus familiaris"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Animal creado exitosamente",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "nombre": "Max",
    "raza": "Labrador",
    "descripcion": "Perro muy amigable y juguetón",
    "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
    "peso": 30.5,
    "altura": 60,
    "edad": 3,
    "habitat": "terrestre",
    "especie": "Canis lupus familiaris",
    "createdAt": "2024-12-01T15:30:00.000Z",
    "updatedAt": "2024-12-01T15:30:00.000Z",
    "__v": 0
  }
}
```

---

### 3. Listar Todos los Animales
**Request:** `GET /api/animals`

**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "nombre": "Max",
      "raza": "Labrador",
      "descripcion": "Perro muy amigable y juguetón",
      "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
      "peso": 30.5,
      "altura": 60,
      "edad": 3,
      "habitat": "terrestre",
      "especie": "Canis lupus familiaris",
      "createdAt": "2024-12-01T15:30:00.000Z",
      "updatedAt": "2024-12-01T15:30:00.000Z",
      "__v": 0
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "nombre": "Luna",
      "raza": "Gato Persa",
      "descripcion": "Gata muy tranquila y elegante",
      "urlImagen": "https://cataas.com/cat",
      "peso": 4.5,
      "altura": 25,
      "edad": 2,
      "habitat": "terrestre",
      "especie": "Felis catus",
      "createdAt": "2024-12-01T15:32:00.000Z",
      "updatedAt": "2024-12-01T15:32:00.000Z",
      "__v": 0
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "nombre": "Flipper",
      "raza": "Delfín Nariz de Botella",
      "descripcion": "Delfín inteligente y sociable",
      "urlImagen": "https://example.com/dolphin.jpg",
      "peso": 150,
      "altura": 250,
      "edad": 8,
      "habitat": "acuático",
      "especie": "Tursiops truncatus",
      "createdAt": "2024-12-01T15:35:00.000Z",
      "updatedAt": "2024-12-01T15:35:00.000Z",
      "__v": 0
    }
  ]
}
```

---

### 4. Obtener Animal por ID
**Request:** `GET /api/animals/507f1f77bcf86cd799439011`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "nombre": "Max",
    "raza": "Labrador",
    "descripcion": "Perro muy amigable y juguetón",
    "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
    "peso": 30.5,
    "altura": 60,
    "edad": 3,
    "habitat": "terrestre",
    "especie": "Canis lupus familiaris",
    "createdAt": "2024-12-01T15:30:00.000Z",
    "updatedAt": "2024-12-01T15:30:00.000Z",
    "__v": 0
  }
}
```

---

### 5. Actualizar Animal
**Request:** `PUT /api/animals/507f1f77bcf86cd799439011`
```json
{
  "peso": 32,
  "descripcion": "Perro muy amigable, juguetón y extremadamente fiel"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Animal actualizado exitosamente",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "nombre": "Max",
    "raza": "Labrador",
    "descripcion": "Perro muy amigable, juguetón y extremadamente fiel",
    "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
    "peso": 32,
    "altura": 60,
    "edad": 3,
    "habitat": "terrestre",
    "especie": "Canis lupus familiaris",
    "createdAt": "2024-12-01T15:30:00.000Z",
    "updatedAt": "2024-12-01T16:00:00.000Z",
    "__v": 0
  }
}
```

---

### 6. Eliminar Animal
**Request:** `DELETE /api/animals/507f1f77bcf86cd799439011`

**Response (200):**
```json
{
  "success": true,
  "message": "Animal eliminado exitosamente",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "nombre": "Max",
    "raza": "Labrador",
    "descripcion": "Perro muy amigable, juguetón y extremadamente fiel",
    "urlImagen": "https://images.dog.ceo/breeds/labrador/n02099712_1234.jpg",
    "peso": 32,
    "altura": 60,
    "edad": 3,
    "habitat": "terrestre",
    "especie": "Canis lupus familiaris",
    "createdAt": "2024-12-01T15:30:00.000Z",
    "updatedAt": "2024-12-01T16:00:00.000Z",
    "__v": 0
  }
}
```

---

## ❌ Respuestas de Error

### 1. Login - Credenciales Inválidas
**Response (401):**
```json
{
  "success": false,
  "message": "Credenciales inválidas"
}
```

---

### 2. Login - Datos Faltantes
**Response (400):**
```json
{
  "success": false,
  "message": "Por favor, proporcione usuario y contraseña"
}
```

---

### 3. Sin Token de Autenticación
**Response (401):**
```json
{
  "success": false,
  "message": "Acceso denegado. No se proporcionó token de autenticación"
}
```

---

### 4. Token Expirado
**Response (401):**
```json
{
  "success": false,
  "message": "Token expirado. Por favor, inicie sesión nuevamente"
}
```

---

### 5. Token Inválido
**Response (401):**
```json
{
  "success": false,
  "message": "Token inválido"
}
```

---

### 6. Validación - Campos Faltantes
**Response (400):**
```json
{
  "success": false,
  "message": "Error de validación",
  "errors": [
    "El nombre del animal es obligatorio",
    "La raza es obligatoria",
    "El peso es obligatorio"
  ]
}
```

---

### 7. Validación - Valores Inválidos
**Response (400):**
```json
{
  "success": false,
  "message": "Error de validación",
  "errors": [
    "El peso no puede ser negativo"
  ]
}
```

---

### 8. Animal No Encontrado
**Response (404):**
```json
{
  "success": false,
  "message": "Animal no encontrado"
}
```

---

### 9. Ruta No Encontrada
**Response (404):**
```json
{
  "success": false,
  "message": "Ruta no encontrada"
}
```

---

### 10. Error del Servidor
**Response (500):**
```json
{
  "success": false,
  "message": "Error al crear el animal",
  "error": "Detalles del error técnico"
}
```

---

## 🎯 Códigos de Estado HTTP Usados

- **200** - OK (operación exitosa)
- **201** - Created (recurso creado exitosamente)
- **400** - Bad Request (datos inválidos o faltantes)
- **401** - Unauthorized (sin autenticación o token inválido)
- **404** - Not Found (recurso no encontrado)
- **500** - Internal Server Error (error del servidor)

---

## 📌 Notas Importantes

1. Todas las respuestas tienen el campo `success` (true/false)
2. Los errores siempre incluyen un campo `message` descriptivo
3. Los datos exitosos se devuelven en el campo `data`
4. MongoDB genera automáticamente:
   - `_id` (ID único del documento)
   - `createdAt` (fecha de creación)
   - `updatedAt` (fecha de última actualización)
   - `__v` (versión del documento)

5. El token JWT debe incluirse en todas las rutas de animales:
   ```
   Authorization: Bearer {token}
   ```

6. El token expira exactamente 1 hora después de ser generado
