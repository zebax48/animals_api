# 🔧 Configuración de Variables de Entorno

## 📝 Archivo `.env`

Este archivo contiene las configuraciones sensibles de la aplicación que NO deben ser compartidas públicamente.

### ⚙️ Variables Configuradas

```env
# Conexión a MongoDB Atlas
MONGO_URI=mongodb+srv://zebax48:U1IVatTNvNDJ7Xye@software-ra-tdea.lshg1.mongodb.net/animalsapi?retryWrites=true&w=majority&appName=Software-Ra-TdeA

# Secreto para firmar tokens JWT
JWT_SECRET=mi_secreto_super_seguro_para_jwt_2024

# Puerto del servidor
PORT=3000
```

---

## 📖 Descripción de Cada Variable

### 1. `MONGO_URI`
**Descripción:** URI de conexión a MongoDB Atlas

**Formato:**
```
mongodb+srv://<usuario>:<password>@<cluster>/<database>?<opciones>
```

**Desglose de la URI actual:**
- **Usuario:** `zebax48`
- **Password:** `U1IVatTNvNDJ7Xye`
- **Cluster:** `software-ra-tdea.lshg1.mongodb.net`
- **Base de datos:** `animalsapi`
- **Opciones:**
  - `retryWrites=true` - Reintenta escrituras fallidas
  - `w=majority` - Confirmación de escritura en mayoría de nodos
  - `appName=Software-Ra-TdeA` - Nombre de la aplicación

**Uso en el código:**
```javascript
// config/database.js
mongoose.connect(process.env.MONGO_URI);
```

---

### 2. `JWT_SECRET`
**Descripción:** Clave secreta para firmar y verificar tokens JWT

**Valor actual:** `mi_secreto_super_seguro_para_jwt_2024`

**⚠️ IMPORTANTE:**
- **NUNCA** compartas este secreto públicamente
- En producción, usa un valor más complejo y aleatorio
- Si cambias este valor, todos los tokens existentes se invalidarán

**Cómo generar un secreto seguro:**
```bash
# Opción 1: Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Opción 2: OpenSSL
openssl rand -base64 64
```

**Uso en el código:**
```javascript
// routes/auth.js - Generar token
jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

// middleware/auth.js - Verificar token
jwt.verify(token, process.env.JWT_SECRET);
```

---

### 3. `PORT`
**Descripción:** Puerto en el que se ejecutará el servidor Express

**Valor por defecto:** `3000`

**Puertos comunes:**
- `3000` - Desarrollo (por defecto)
- `8080` - Alternativa común
- `5000` - Otra alternativa
- `80` - HTTP estándar (requiere permisos admin)
- `443` - HTTPS estándar (requiere permisos admin)

**Uso en el código:**
```javascript
// index.js
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
```

---

## 🔒 Seguridad

### ✅ Buenas Prácticas

1. **Nunca subir `.env` a Git**
   - Ya está incluido en `.gitignore`
   - Evita exponer credenciales

2. **Usar diferentes `.env` para cada entorno**
   ```
   .env.development
   .env.production
   .env.test
   ```

3. **Documentar variables en `.env.example`**
   ```env
   MONGO_URI=tu_uri_de_mongodb
   JWT_SECRET=tu_secreto_jwt
   PORT=3000
   ```

4. **Rotar credenciales periódicamente**
   - Cambiar JWT_SECRET cada cierto tiempo
   - Actualizar contraseñas de BD

---

## 🛠️ Cómo Modificar las Variables

### Para cambiar la base de datos:
1. Crear nueva base de datos en MongoDB Atlas
2. Obtener la nueva URI de conexión
3. Actualizar `MONGO_URI` en `.env`
4. Reiniciar el servidor

### Para cambiar el puerto:
1. Verificar que el nuevo puerto esté disponible
2. Actualizar `PORT` en `.env`
3. Reiniciar el servidor
4. Acceder a `http://localhost:{nuevo_puerto}`

### Para cambiar el secreto JWT:
1. Generar nuevo secreto aleatorio
2. Actualizar `JWT_SECRET` en `.env`
3. Reiniciar el servidor
4. **NOTA:** Todos los usuarios necesitarán hacer login nuevamente

---

## 🔍 Verificar que las Variables se Carguen

Agrega esto temporalmente en `index.js` después de `require('dotenv').config()`:

```javascript
console.log('Variables de entorno cargadas:');
console.log('- MONGO_URI:', process.env.MONGO_URI ? '✅ Configurada' : '❌ No configurada');
console.log('- JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configurada' : '❌ No configurada');
console.log('- PORT:', process.env.PORT || 'Usando 3000 por defecto');
```

---

## 📋 Plantilla `.env.example`

Crea un archivo `.env.example` (sin datos sensibles) para compartir con el equipo:

```env
# MongoDB
MONGO_URI=mongodb+srv://usuario:password@cluster/database?opciones

# JWT
JWT_SECRET=tu_secreto_super_seguro

# Server
PORT=3000
```

---

## ⚠️ Recordatorios

1. ✅ El archivo `.env` está en `.gitignore`
2. ✅ Nunca compartas credenciales en repositorios públicos
3. ✅ Usa variables de entorno en servicios de hosting (Heroku, Vercel, etc.)
4. ✅ Documenta las variables necesarias para nuevos desarrolladores
5. ✅ Mantén respaldos seguros de las credenciales de producción

---

## 🚀 Despliegue

### Heroku
```bash
heroku config:set MONGO_URI="tu_uri"
heroku config:set JWT_SECRET="tu_secreto"
```

### Vercel / Netlify
- Agregar variables en el panel de configuración
- No incluir el archivo `.env` en el despliegue

### Docker
```dockerfile
ENV MONGO_URI=${MONGO_URI}
ENV JWT_SECRET=${JWT_SECRET}
ENV PORT=${PORT}
```

---

¡Las variables de entorno están correctamente configuradas! 🎉
