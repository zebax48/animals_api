# 🚀 Guía Rápida de Uso - API de Animales

## ✅ Estado Actual
- ✅ Servidor funcionando en http://localhost:3000
- ✅ MongoDB conectado correctamente
- ✅ Todas las rutas configuradas

## 📝 Pasos para Usar la API

### 1️⃣ HACER LOGIN
Primero necesitas autenticarte para obtener el token JWT.

**URL:** `POST http://localhost:3000/api/auth/login`

**Body (JSON):**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "token": "eyJhbGci...",  // ⬅️ COPIA ESTE TOKEN
  "expiresIn": "1h"
}
```

### 2️⃣ USAR EL TOKEN
Copia el token y úsalo en el header de todas las peticiones a `/api/animals`:

```
Authorization: Bearer eyJhbGci...
```

### 3️⃣ PROBAR LOS ENDPOINTS

#### ➕ Crear un Animal
```
POST http://localhost:3000/api/animals
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "nombre": "Max",
  "raza": "Labrador",
  "descripcion": "Perro muy amigable",
  "peso": 30.5,
  "altura": 60,
  "edad": 3,
  "habitat": "terrestre"
}
```

#### 📋 Listar Todos
```
GET http://localhost:3000/api/animals
Authorization: Bearer {tu_token}
```

#### 🔍 Ver Uno
```
GET http://localhost:3000/api/animals/{id}
Authorization: Bearer {tu_token}
```

#### ✏️ Actualizar
```
PUT http://localhost:3000/api/animals/{id}
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "peso": 32
}
```

#### 🗑️ Eliminar
```
DELETE http://localhost:3000/api/animals/{id}
Authorization: Bearer {tu_token}
```

## 🛠️ Herramientas Recomendadas

### Opción 1: Thunder Client (VS Code)
1. Instala la extensión "Thunder Client" en VS Code
2. Importa el archivo `thunder-collection.json`
3. Usa la colección de requests pre-configurada

### Opción 2: Postman
1. Importa el archivo `thunder-collection.json` (compatible)
2. Actualiza la variable `{{token}}` después del login

### Opción 3: REST Client (VS Code)
1. Instala la extensión "REST Client"
2. Abre el archivo `ejemplos-requests.http`
3. Haz clic en "Send Request" sobre cada petición

### Opción 4: cURL (Terminal)
```bash
# Login
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\"}"

# Crear Animal (reemplaza {token} con tu token)
curl -X POST http://localhost:3000/api/animals -H "Authorization: Bearer {token}" -H "Content-Type: application/json" -d "{\"nombre\":\"Max\",\"raza\":\"Labrador\",\"descripcion\":\"Perro amigable\",\"peso\":30.5,\"altura\":60}"
```

## ⚠️ Recordatorios Importantes

1. **El token expira en 1 hora** - Si obtienes error 401, haz login nuevamente
2. **Campos obligatorios:** nombre, raza, descripcion, peso, altura
3. **Valores de habitat:** terrestre, acuático, aéreo, anfibio
4. **Usuario hardcodeado:** admin / admin123 (no hay BD de usuarios)

## 🔧 Comandos Útiles

```bash
# Iniciar servidor
npm start

# Desarrollo con auto-reload
npm run dev

# Ver documentación
# Abrir en navegador: http://localhost:3000
```

## 📊 Estructura de Datos

**Animal completo:**
```json
{
  "nombre": "Max",              // String (requerido)
  "raza": "Labrador",          // String (requerido)
  "descripcion": "...",        // String (requerido)
  "urlImagen": "https://...",  // String (opcional)
  "peso": 30.5,                // Number (requerido, >= 0)
  "altura": 60,                // Number (requerido, >= 0)
  "edad": 3,                   // Number (opcional, >= 0)
  "habitat": "terrestre",      // String (terrestre|acuático|aéreo|anfibio)
  "especie": "Canis lupus"     // String (opcional)
}
```

## ✨ Ejemplos Listos para Copiar y Pegar

Ver archivos:
- `ejemplos-requests.http` - Requests con REST Client
- `thunder-collection.json` - Colección para Thunder Client/Postman
- `README.md` - Documentación completa

¡Listo para usar! 🎉
