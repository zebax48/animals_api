# 🐾 API de Animales - TdeA

API RESTful práctica para gestión de animales, desarrollada con Node.js, Express, MongoDB y JWT.

## 📋 Características

- ✅ Autenticación con JWT (duración 1 hora)
- ✅ CRUD completo de animales
- ✅ Conexión a MongoDB Atlas
- ✅ Validación de datos
- ✅ Rutas protegidas con middleware

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. El archivo `.env` ya está configurado con:
   - URI de MongoDB Atlas
   - Secret para JWT
   - Puerto del servidor

3. Iniciar el servidor:
```bash
npm start
```

Para desarrollo con auto-reload:
```bash
npm run dev
```

## 🔐 Autenticación

### Login
**Endpoint:** `POST /api/auth/login`

**Credenciales hardcodeadas:**
- Usuario: `admin`
- Contraseña: `admin123`

**Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "1h",
  "user": {
    "username": "admin"
  }
}
```

**Nota:** El token expira en 1 hora.

## 🐶 Endpoints de Animales

Todas las rutas requieren el header de autenticación:
```
Authorization: Bearer {token}
```

### 1. Listar todos los animales
**GET** `/api/animals`

**Respuesta:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### 2. Obtener un animal por ID
**GET** `/api/animals/:id`

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "nombre": "Max",
    "raza": "Labrador",
    ...
  }
}
```

### 3. Crear un nuevo animal
**POST** `/api/animals`

**Body:**
```json
{
  "nombre": "Max",
  "raza": "Labrador",
  "descripcion": "Perro muy amigable y juguetón",
  "urlImagen": "https://example.com/max.jpg",
  "peso": 30.5,
  "altura": 60,
  "edad": 3,
  "habitat": "terrestre",
  "especie": "Canis lupus familiaris"
}
```

**Campos obligatorios:**
- `nombre` (String)
- `raza` (String)
- `descripcion` (String)
- `peso` (Number, mayor a 0)
- `altura` (Number, mayor a 0)

**Campos opcionales:**
- `urlImagen` (String, tiene valor por defecto)
- `edad` (Number)
- `habitat` (String: terrestre, acuático, aéreo, anfibio)
- `especie` (String)

### 4. Actualizar un animal
**PUT** `/api/animals/:id`

**Body:** (enviar solo los campos a actualizar)
```json
{
  "peso": 32,
  "descripcion": "Perro muy amigable, juguetón y fiel"
}
```

### 5. Eliminar un animal
**DELETE** `/api/animals/:id`

**Respuesta:**
```json
{
  "success": true,
  "message": "Animal eliminado exitosamente",
  "data": {...}
}
```

## 📝 Modelo de Animal

```javascript
{
  nombre: String (requerido),
  raza: String (requerido),
  descripcion: String (requerido),
  urlImagen: String (default: placeholder),
  peso: Number (requerido, >= 0),
  altura: Number (requerido, >= 0),
  edad: Number (>= 0),
  habitat: String (terrestre|acuático|aéreo|anfibio),
  especie: String,
  createdAt: Date (automático),
  updatedAt: Date (automático)
}
```

## 🧪 Ejemplos de Uso con cURL

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

### Crear Animal
```bash
curl -X POST http://localhost:3000/api/animals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {tu_token}" \
  -d "{\"nombre\":\"Luna\",\"raza\":\"Gato Persa\",\"descripcion\":\"Gata tranquila\",\"peso\":4.5,\"altura\":25,\"edad\":2,\"habitat\":\"terrestre\"}"
```

### Listar Animales
```bash
curl -X GET http://localhost:3000/api/animals \
  -H "Authorization: Bearer {tu_token}"
```

## 📦 Estructura del Proyecto

```
api-animales/
├── config/
│   └── database.js       # Configuración de MongoDB
├── middleware/
│   └── auth.js           # Middleware de autenticación JWT
├── models/
│   └── Animal.js         # Modelo de Animal
├── routes/
│   ├── auth.js           # Rutas de autenticación
│   └── animals.js        # Rutas del CRUD de animales
├── .env                  # Variables de entorno
├── .gitignore
├── index.js              # Servidor principal
├── package.json
└── README.md
```

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB Atlas** - Base de datos
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación
- **bcryptjs** - Encriptación de contraseñas
- **dotenv** - Variables de entorno
- **cors** - Cross-Origin Resource Sharing

## 👨‍💻 Autor

Sebastian Agudelo - TdeA

## 📄 Licencia

ISC
