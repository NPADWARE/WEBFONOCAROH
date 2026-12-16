# Cómo Actualizar el Componente EmailCapturePopup

Después de desplegar el backend en Vercel, necesitas actualizar el componente para que apunte a la nueva URL de la API.

---

## Opción 1: Configurar URL dinámica con variables de entorno (RECOMENDADO)

### Paso 1: Actualizar `nuxt.config.ts`

Agrega una nueva variable pública en `runtimeConfig`:

```typescript
runtimeConfig: {
  // ... otras variables privadas ...

  public: {
    baseUrl: process.env.NUXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:3000', // NUEVA
    gtag: {
      id: process.env.NUXT_PUBLIC_GTAG_ID || 'G-XXXXXXXXXX'
    },
    mpPublicKey: process.env.NUXT_PUBLIC_MP_PUBLIC_KEY
  }
},
```

### Paso 2: Crear archivo `.env.local` (para desarrollo local)

```bash
NUXT_PUBLIC_API_URL=http://localhost:3000
```

### Paso 3: Configurar en producción

Cuando generes el build para Hostinger, usa:

```bash
# Windows PowerShell
$env:NUXT_PUBLIC_API_URL="https://fonocaroh-backend.vercel.app"
npm run generate

# Windows CMD
set NUXT_PUBLIC_API_URL=https://fonocaroh-backend.vercel.app
npm run generate

# Linux/Mac
NUXT_PUBLIC_API_URL=https://fonocaroh-backend.vercel.app npm run generate
```

### Paso 4: Actualizar `EmailCapturePopup.vue`

Cambia las líneas 233-243 de:

```javascript
const response = await fetch('/api/subscribe', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: name.value.trim(),
    email: email.value.trim()
  })
})
```

A:

```javascript
// Obtener la URL de la API desde la configuración
const config = useRuntimeConfig()
const apiUrl = config.public.apiUrl

const response = await fetch(`${apiUrl}/api/subscribe`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: name.value.trim(),
    email: email.value.trim()
  })
})
```

---

## Opción 2: URL hardcodeada (Más simple, menos flexible)

Simplemente cambia la línea 234 en `app/components/EmailCapturePopup.vue` de:

```javascript
const response = await fetch('/api/subscribe', {
```

A:

```javascript
const API_URL = 'https://fonocaroh-backend.vercel.app' // Tu URL de Vercel

const response = await fetch(`${API_URL}/api/subscribe`, {
```

### Versión completa:

```javascript
// Enviar formulario (líneas 216-265)
const handleSubmit = async () => {
  errorMessage.value = ''

  // Validación básica
  if (!name.value || name.value.trim().length < 2) {
    errorMessage.value = 'Por favor ingresa tu nombre'
    return
  }

  if (!email.value || !email.value.includes('@')) {
    errorMessage.value = 'Por favor ingresa un correo válido'
    return
  }

  isSubmitting.value = true

  try {
    // URL de la API en Vercel
    const API_URL = 'https://fonocaroh-backend.vercel.app'

    // Enviar datos al servidor para guardarlo en Google Sheets
    const response = await fetch(`${API_URL}/api/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim()
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Error al enviar suscripción')
    }

    console.log('Suscripción exitosa:', { name: name.value, email: email.value })

    // Cerrar popup con éxito
    handleClose()

    // Mostrar notificación de éxito
    alert(`¡Gracias por suscribirte, ${name.value}! Pronto recibirás noticias nuestras.`)

  } catch (error) {
    errorMessage.value = 'Ocurrió un error. Por favor intenta nuevamente.'
    console.error('Error al enviar suscripción:', error)
  } finally {
    isSubmitting.value = false
  }
}
```

---

## ¿Cuál opción elegir?

| Opción | Ventajas | Desventajas | Recomendado para |
|--------|----------|-------------|------------------|
| **Opción 1** (Variable entorno) | Flexible, fácil cambiar URL sin modificar código | Requiere configurar variable al generar | Proyectos profesionales |
| **Opción 2** (Hardcodeada) | Súper simple, solo cambiar 1 línea | Menos flexible | Proyectos simples |

**Recomendación**: Si planeas agregar más funcionalidades después (pagos, admin, etc.), usa **Opción 1**. Si solo usarás Google Sheets por mucho tiempo, usa **Opción 2**.

---

## Después de actualizar:

1. Regenerar el build:
   ```bash
   npm run generate
   ```

2. Subir `.output/public` a Hostinger

3. Probar el formulario en tu sitio web

---

## Troubleshooting

### Error: "Failed to fetch"
- Verifica que la URL de Vercel esté correcta
- Asegúrate de que el backend esté deployado en Vercel
- Revisa la consola del navegador (F12) para ver el error exacto

### Error CORS
- Si ves un error de CORS, asegúrate de haber agregado el middleware CORS (ver `DEPLOY_BACKEND_VERCEL.md`, Paso 9)
- Verifica que `https://fonocaroh.com` esté en la lista de `allowedOrigins`

### Error 404 en /api/subscribe
- Verifica que el backend esté correctamente deployado en Vercel
- Prueba acceder directamente a `https://tu-proyecto.vercel.app/api/subscribe` (debería dar error 405, no 404)

---

**Archivo a modificar**: `app/components/EmailCapturePopup.vue` (línea 234)
