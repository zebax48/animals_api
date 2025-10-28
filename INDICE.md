# 📚 Índice de Documentación - API de Animales TdeA

¡Bienvenido a la API de Animales! Esta es una guía completa de todos los recursos disponibles.

---

## 🚀 Inicio Rápido

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   ```bash
   npm start
   ```

3. **Acceder a la API:**
   - Documentación: http://localhost:3000
   - Endpoint de Login: http://localhost:3000/api/auth/login
   - Endpoints de Animales: http://localhost:3000/api/animals

---

## 📖 Documentación Disponible

### 📘 Documentación Principal
- **[README.md](README.md)** - Documentación completa del proyecto
  - Instalación y configuración
  - Todos los endpoints con ejemplos
  - Códigos de respuesta
  - Ejemplos con cURL

### 📗 Guías de Uso
- **[GUIA-RAPIDA.md](GUIA-RAPIDA.md)** - Guía rápida para empezar
  - Pasos para usar la API
  - Herramientas recomendadas
  - Comandos útiles
  - Ejemplos listos para copiar

### 📙 Estructura del Proyecto
- **[ESTRUCTURA.md](ESTRUCTURA.md)** - Arquitectura del proyecto
  - Estructura de carpetas y archivos
  - Descripción de cada componente
  - Flujo de la aplicación
  - Dependencias explicadas

### 📕 Ejemplos de Respuestas
- **[EJEMPLOS-RESPUESTAS.md](EJEMPLOS-RESPUESTAS.md)** - Respuestas de la API
  - Respuestas exitosas con datos de ejemplo
  - Mensajes de error
  - Códigos de estado HTTP
  - Formato de las respuestas

### 🔧 Configuración
- **[CONFIGURACION-ENV.md](CONFIGURACION-ENV.md)** - Variables de entorno
  - Explicación de cada variable
  - Buenas prácticas de seguridad
  - Cómo modificar configuraciones
  - Despliegue en producción

---

## 🧪 Herramientas para Probar la API

### 1. Archivo HTTP Requests
- **[ejemplos-requests.http](ejemplos-requests.http)**
  - Requests pre-configuradas
  - Usar con extensión "REST Client" de VS Code
  - Ejemplos de todos los endpoints

### 2. Colección Thunder Client / Postman
- **[thunder-collection.json](thunder-collection.json)**
  - Importar en Thunder Client (VS Code)
  - También compatible con Postman
  - Variables de entorno incluidas

---

## 📂 Estructura de Archivos del Proyecto

```
api-animales/
│
├── 📂 config/
│   └── database.js              # ⚙️ Conexión a MongoDB
│
├── 📂 middleware/
│   └── auth.js                  # 🔐 Autenticación JWT
│
├── 📂 models/
│   └── Animal.js                # 📋 Modelo de datos
│
├── 📂 routes/
│   ├── auth.js                  # 🔑 Rutas de login
│   └── animals.js               # 🐾 CRUD de animales
│
├── 📂 Documentación/
│   ├── README.md                # 📘 Documentación completa
│   ├── GUIA-RAPIDA.md           # 📗 Inicio rápido
│   ├── ESTRUCTURA.md            # 📙 Arquitectura
│   ├── EJEMPLOS-RESPUESTAS.md   # 📕 Ejemplos de API
│   ├── CONFIGURACION-ENV.md     # 🔧 Variables de entorno
│   └── INDICE.md                # 📚 Este archivo
│
├── 📂 Herramientas de Testing/
│   ├── ejemplos-requests.http   # 🧪 REST Client
│   └── thunder-collection.json  # 🧪 Thunder/Postman
│
├── 📄 index.js                  # 🚀 Servidor principal
├── 📄 package.json              # 📦 Dependencias
├── 📄 .env                      # 🔒 Variables de entorno
└── 📄 .gitignore                # 🚫 Archivos ignorados
```

---

## 🎯 Flujo de Trabajo Recomendado

### Para Estudiantes - Primera Vez

1. **Leer la documentación:**
   - Comienza con [GUIA-RAPIDA.md](GUIA-RAPIDA.md)
   - Luego revisa [README.md](README.md)

2. **Entender la estructura:**
   - Lee [ESTRUCTURA.md](ESTRUCTURA.md)
   - Explora los archivos en cada carpeta

3. **Probar la API:**
   - Abre [ejemplos-requests.http](ejemplos-requests.http)
   - Prueba el login primero
   - Luego prueba el CRUD de animales

4. **Estudiar las respuestas:**
   - Revisa [EJEMPLOS-RESPUESTAS.md](EJEMPLOS-RESPUESTAS.md)
   - Compara con tus propias respuestas

### Para Desarrollo

1. **Configurar entorno:**
   ```bash
   npm install
   npm start
   ```

2. **Probar endpoints:**
   - Usar Thunder Client o REST Client
   - Importar [thunder-collection.json](thunder-collection.json)

3. **Modificar código:**
   - Entender [ESTRUCTURA.md](ESTRUCTURA.md) primero
   - Hacer cambios incrementales
   - Probar después de cada cambio

---

## 🔑 Credenciales de Acceso

### Usuario de Login (Hardcoded)
```json
{
  "username": "admin",
  "password": "admin123"
}
```

### MongoDB
- URI configurada en `.env`
- Base de datos: `animalsapi`
- Colección: `animals`

---

## 📊 Endpoints Disponibles

### Autenticación
- `POST /api/auth/login` - Obtener token JWT

### Animales (Requieren autenticación)
- `GET /api/animals` - Listar todos
- `GET /api/animals/:id` - Obtener uno
- `POST /api/animals` - Crear nuevo
- `PUT /api/animals/:id` - Actualizar
- `DELETE /api/animals/:id` - Eliminar

---

## 🛠️ Comandos Útiles

```bash
# Instalar dependencias
npm install

# Iniciar servidor (producción)
npm start

# Desarrollo con auto-reload
npm run dev

# Ver ayuda
npm help
```

---

## 📞 Soporte

### Problemas Comunes

1. **Error de conexión a MongoDB**
   - Verifica que la URI en `.env` sea correcta
   - Revisa [CONFIGURACION-ENV.md](CONFIGURACION-ENV.md)

2. **Token expirado**
   - Haz login nuevamente
   - El token dura 1 hora

3. **Error 401 Unauthorized**
   - Asegúrate de incluir el header `Authorization: Bearer {token}`
   - Verifica que el token sea válido

4. **Error de validación**
   - Revisa los campos obligatorios en [README.md](README.md)
   - Consulta [EJEMPLOS-RESPUESTAS.md](EJEMPLOS-RESPUESTAS.md)

---

## 📚 Recursos de Aprendizaje

### Tecnologías Usadas
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [JWT](https://jwt.io/)

### Conceptos Implementados
- API RESTful
- Autenticación con JWT
- CRUD completo
- Middleware en Express
- Validación de datos
- Manejo de errores
- Variables de entorno

---

## ✅ Checklist de Implementación

- ✅ Servidor Express configurado
- ✅ Conexión a MongoDB Atlas
- ✅ Autenticación JWT (1 hora de expiración)
- ✅ Login con usuario hardcodeado
- ✅ CRUD completo de animales
- ✅ Validación de datos
- ✅ Manejo de errores robusto
- ✅ CORS habilitado
- ✅ Documentación completa
- ✅ Ejemplos de uso
- ✅ Colección de Postman/Thunder Client

---

## 🎓 Para Profesores

Este proyecto incluye:
- Código bien estructurado y comentado
- Documentación exhaustiva
- Ejemplos prácticos
- Herramientas de testing listas
- Buenas prácticas de desarrollo
- Conceptos fundamentales de backend

**Temas que cubre:**
- Arquitectura de APIs REST
- Seguridad con JWT
- Base de datos NoSQL
- Validación de datos
- Manejo de errores
- Middleware
- Variables de entorno

---

## 🎉 ¡Todo Listo!

La API está completamente funcional y lista para usar. 

**Siguiente paso:** Abre [GUIA-RAPIDA.md](GUIA-RAPIDA.md) y comienza a probar la API.

¡Buena suerte con tu proyecto! 🚀🐾
