# Guía de Despliegue: Backend en Vercel + Frontend en Hostinger

Esta guía te ayudará a desplegar solo el **backend (APIs)** en Vercel mientras mantienes el **frontend estático** en Hostinger.

---

## Arquitectura del Despliegue

```
Frontend (HTML/CSS/JS)  →  Hostinger (hosting compartido)
         ↓ (llama a)
Backend (APIs Node.js)  →  Vercel (gratis)
         ↓ (guarda en)
Google Sheets          →  Google Cloud
```

---

## PASO 1: Preparar el Proyecto para Vercel

### 1.1 Crear archivo `vercel.json` en la raíz del proyecto

Crea un archivo llamado `vercel.json` con esta configuración:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "nuxt.config.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### 1.2 Modificar `nuxt.config.ts`

Cambia la línea 148 de:
```typescript
preset: 'static',
```

A:
```typescript
preset: 'node-server',
```

---

## PASO 2: Configurar Vercel

### 2.1 Crear cuenta en Vercel

1. Ve a https://vercel.com
2. Haz clic en "Sign Up"
3. Regístrate con GitHub, GitLab o email

### 2.2 Instalar Vercel CLI (opcional pero recomendado)

Abre tu terminal y ejecuta:

```bash
npm install -g vercel
```

---

## PASO 3: Subir el Código a Git

### 3.1 Inicializar repositorio (si no lo has hecho)

```bash
# En la carpeta del proyecto
git init
git add .
git commit -m "Preparar deploy para Vercel"
```

### 3.2 Crear repositorio en GitHub

1. Ve a https://github.com/new
2. Crea un nuevo repositorio llamado `fonocaroh-backend`
3. NO inicialices con README

### 3.3 Subir código a GitHub

```bash
# Reemplaza TU_USUARIO con tu usuario de GitHub
git remote add origin https://github.com/ckbruiz-cell/fonocaroh-backend
git branch -M main
git push -u origin main
```

---

## PASO 4: Deploy en Vercel

### Opción A: Deploy desde la Web (Más fácil)

1. Inicia sesión en https://vercel.com/dashboard
2. Haz clic en "Add New..." → "Project"
3. Selecciona "Import Git Repository"
4. Autoriza acceso a tu cuenta de GitHub
5. Selecciona el repositorio `fonocaroh-backend`
6. Vercel detectará automáticamente que es un proyecto Nuxt
7. Haz clic en "Deploy"

### Opción B: Deploy desde CLI

```bash
# En la carpeta del proyecto
vercel login
vercel
```

Sigue las instrucciones en pantalla.

---

## PASO 5: Configurar Variables de Entorno en Vercel

### 5.1 Obtener credenciales de Google Sheets

Si aún no las tienes, sigue estos pasos:

1. Ve a https://console.cloud.google.com/
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita "Google Sheets API"
4. Ve a "Credenciales" → "Crear credenciales" → "Cuenta de servicio"
5. Descarga el archivo JSON de credenciales
6. Abre el archivo JSON y **copia TODO el contenido en UNA SOLA LÍNEA**

### 5.2 Configurar variables en Vercel

1. Ve a tu proyecto en Vercel Dashboard
2. Haz clic en "Settings" → "Environment Variables"
3. Agrega las siguientes variables:

| Variable | Valor | Ejemplo |
|----------|-------|---------|
| `GOOGLE_SHEETS_ID` | ID de tu Google Sheet | `1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms` |
| `GOOGLE_SHEETS_CREDENTIALS` | JSON completo de credenciales | `{"type":"service_account"...}` |

**IMPORTANTE**: El `GOOGLE_SHEETS_CREDENTIALS` debe ser TODO el JSON en UNA LÍNEA, sin saltos de línea.

### 5.3 Obtener el GOOGLE_SHEETS_ID

1. Abre tu Google Sheet
2. Mira la URL: `https://docs.google.com/spreadsheets/d/ABC123xyz/edit`
3. El ID es la parte entre `/d/` y `/edit`: `ABC123xyz`

### 5.4 Compartir Google Sheet con la cuenta de servicio

1. Abre el archivo JSON de credenciales
2. Busca el campo `client_email`, algo como: `fonocaroh@proyecto.iam.gserviceaccount.com`
3. Abre tu Google Sheet
4. Haz clic en "Compartir"
5. Agrega ese email con permisos de **Editor**

---

## PASO 6: Verificar el Deploy

### 6.1 Obtener URL de Vercel

Después del deploy, Vercel te dará una URL como:
```
https://fonocaroh-backend.vercel.app
```

### 6.2 Probar el endpoint

Abre tu navegador o usa curl:

```bash
curl -X POST https://fonocaroh-backend.vercel.app/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'
```

Deberías recibir:
```json
{"success":true,"message":"Suscripción exitosa"}
```

Y el dato debería aparecer en tu Google Sheet.

---

## PASO 7: Actualizar Frontend en Hostinger

### 7.1 Configurar la URL de la API

En tu proyecto local, busca el archivo donde haces la llamada a `/api/subscribe` (probablemente en un componente Vue).

**Antes:**
```javascript
const response = await fetch('/api/subscribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email })
})
```

**Después:**
```javascript
const API_URL = 'https://fonocaroh-backend.vercel.app' // Tu URL de Vercel

const response = await fetch(`${API_URL}/api/subscribe`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email })
})
```

### 7.2 Regenerar el build estático

```bash
npm run generate
```

### 7.3 Re-subir a Hostinger

1. Ve a `.output/public`
2. Sube TODO el contenido a `/public_html` en Hostinger (reemplaza los archivos anteriores)

---

## PASO 8: Configurar Dominio Personalizado (Opcional)

Si quieres usar `api.fonocaroh.com` en lugar de `fonocaroh-backend.vercel.app`:

1. Ve a tu proyecto en Vercel → "Settings" → "Domains"
2. Agrega `api.fonocaroh.com`
3. Vercel te dará instrucciones para configurar DNS
4. En Hostinger, ve a "Dominios" → "DNS Zone"
5. Agrega un registro CNAME:
   - **Name**: `api`
   - **Value**: `cname.vercel-dns.com`
6. Espera 5-10 minutos para propagación

Luego actualiza tu frontend para usar:
```javascript
const API_URL = 'https://api.fonocaroh.com'
```

---

## PASO 9: Configurar CORS (si es necesario)

Si obtienes errores de CORS, crea un archivo `server/middleware/cors.ts`:

```typescript
export default defineEventHandler((event) => {
  const allowedOrigins = [
    'https://fonocaroh.com',
    'https://www.fonocaroh.com',
    'http://localhost:3000' // Para desarrollo
  ]

  const origin = event.node.req.headers.origin

  if (origin && allowedOrigins.includes(origin)) {
    setResponseHeaders(event, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Credentials': 'true'
    })
  }

  if (event.node.req.method === 'OPTIONS') {
    event.node.res.statusCode = 204
    event.node.res.end()
  }
})
```

Guarda, haz commit y push:

```bash
git add .
git commit -m "Agregar configuración CORS"
git push
```

Vercel hará deploy automáticamente.

---

## Resumen de URLs

| Servicio | URL | Ubicación |
|----------|-----|-----------|
| Frontend | https://fonocaroh.com | Hostinger |
| Backend API | https://fonocaroh-backend.vercel.app | Vercel |
| Google Sheets | [Tu spreadsheet] | Google Cloud |

---

## Comandos Útiles

### Ver logs en Vercel
```bash
vercel logs
```

### Re-deploy manual
```bash
vercel --prod
```

### Ver variables de entorno
```bash
vercel env ls
```

---

## Troubleshooting

### Error: "GOOGLE_SHEETS_ID is not defined"
- Verifica que agregaste la variable en Vercel Dashboard
- Asegúrate de que pusiste el nombre exacto: `GOOGLE_SHEETS_ID`
- Re-deploya el proyecto después de agregar variables

### Error: "Failed to parse GOOGLE_SHEETS_CREDENTIALS"
- El JSON debe estar en UNA SOLA LÍNEA
- Usa un minificador JSON: https://jsonformatter.org/json-minify
- NO debe tener saltos de línea ni espacios extra

### Error: "The caller does not have permission"
- Verifica que compartiste el Google Sheet con el `client_email` de las credenciales
- Dale permisos de **Editor**, no solo "Viewer"

### Error: CORS
- Implementa el middleware de CORS del PASO 9
- Verifica que la URL del frontend esté en `allowedOrigins`

---

## Próximos Pasos

Una vez que todo funcione:

1. ✅ Puedes eliminar la carpeta `/server` de lo que subes a Hostinger (ya no la necesitas ahí)
2. ✅ Configura dominio personalizado `api.fonocaroh.com`
3. ✅ Agrega monitoreo en Vercel Dashboard
4. ✅ Cuando quieras agregar pagos/MySQL, solo actualiza el código y Vercel hará deploy automático

---

## Soporte

- Documentación Vercel: https://vercel.com/docs
- Documentación Nuxt: https://nuxt.com/docs
- Google Sheets API: https://developers.google.com/sheets

---

**Última actualización:** 2025-11-28
