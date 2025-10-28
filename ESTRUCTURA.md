# 📁 Estructura del Proyecto - API de Animales

```
api-animales/
│
├── 📂 config/
│   └── database.js          # Configuración de conexión a MongoDB
│
├── 📂 middleware/
│   └── auth.js              # Middleware de autenticación JWT
│
├── 📂 models/
│   └── Animal.js            # Modelo de datos de Animal (Mongoose Schema)
│
├── 📂 routes/
│   ├── auth.js              # Rutas de autenticación (Login)
│   └── animals.js           # Rutas CRUD de animales
│
├── 📂 node_modules/         # Dependencias instaladas (generado)
│
├── 📄 index.js              # Servidor principal de Express
├── 📄 package.json          # Configuración de dependencias y scripts
├── 📄 package-lock.json     # Lock de versiones de dependencias
│
├── 📄 .env                  # Variables de entorno (MongoDB URI, JWT Secret)
├── 📄 .gitignore            # Archivos ignorados por Git
│
├── 📘 README.md             # Documentación completa del proyecto
├── 📗 GUIA-RAPIDA.md        # Guía rápida de uso
├── 📙 ejemplos-requests.http # Ejemplos de peticiones HTTP
└── 📕 thunder-collection.json # Colección para Thunder Client/Postman
```

## 🎯 Descripción de Archivos Principales

### **config/database.js**
- Función para conectar a MongoDB Atlas
- Maneja errores de conexión
- Muestra mensajes en consola

### **middleware/auth.js**
- Verifica el token JWT en cada request
- Valida que el token no haya expirado
- Protege las rutas del CRUD

### **models/Animal.js**
- Define el esquema de datos con Mongoose
- Validaciones de campos obligatorios
- Valores por defecto
- Timestamps automáticos

### **routes/auth.js**
- Endpoint de login: `POST /api/auth/login`
- Valida usuario y contraseña hardcodeados
- Genera token JWT con expiración de 1 hora

### **routes/animals.js**
- `GET /api/animals` - Listar todos
- `GET /api/animals/:id` - Obtener uno
- `POST /api/animals` - Crear nuevo
- `PUT /api/animals/:id` - Actualizar
- `DELETE /api/animals/:id` - Eliminar
- Todas las rutas requieren autenticación

### **index.js**
- Servidor Express principal
- Configuración de middlewares (cors, json)
- Registro de rutas
- Conexión a MongoDB
- Servidor HTTP en puerto 3000

### **.env**
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=mi_secreto_super_seguro...
PORT=3000
```

## 📦 Dependencias Instaladas

### Producción:
- **express** - Framework web para Node.js
- **mongoose** - ODM para MongoDB
- **jsonwebtoken** - Generación y verificación de JWT
- **bcryptjs** - Encriptación de contraseñas
- **dotenv** - Manejo de variables de entorno
- **cors** - Habilitar CORS

### Desarrollo:
- **nodemon** - Auto-reload del servidor en desarrollo

## 🚀 Scripts Disponibles

```bash
npm start     # Inicia el servidor (producción)
npm run dev   # Inicia con nodemon (desarrollo)
```

## 🔐 Credenciales

**Usuario Hardcodeado:**
- Username: `admin`
- Password: `admin123`

**MongoDB:**
- URI configurada en `.env`
- Base de datos: `animalsapi`
- Colección: `animals` (creada automáticamente)

## 📊 Flujo de la API

```
1. Cliente → POST /api/auth/login → Token JWT (1h)
                                      ↓
2. Cliente → GET/POST/PUT/DELETE /api/animals
             + Header: Authorization: Bearer {token}
                                      ↓
3. Middleware auth.js → Verifica token
                                      ↓
4. Si válido → Ejecuta operación CRUD en MongoDB
                                      ↓
5. Respuesta JSON con resultado
```

## ✨ Características Implementadas

✅ Autenticación JWT con expiración de 1 hora
✅ CRUD completo de animales
✅ Validación de datos con Mongoose
✅ Manejo de errores robusto
✅ Conexión a MongoDB Atlas
✅ CORS habilitado
✅ Código bien estructurado y comentado
✅ Documentación completa
✅ Ejemplos de uso listos

## 🎓 Para los Estudiantes

Este proyecto sirve como ejemplo práctico de:
- Arquitectura MVC en Node.js
- Autenticación con JWT
- Base de datos NoSQL (MongoDB)
- API RESTful
- Middleware en Express
- Validación de datos
- Buenas prácticas de código

¡Listo para usar y aprender! 🎉
