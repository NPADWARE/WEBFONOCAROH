# Configuración de Google Sheets para Captura de Emails

Este documento explica cómo configurar la integración con Google Sheets para almacenar los emails capturados desde el popup de suscripción.

## Paso 1: Crear un Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Nombre sugerido: "FONOCAROH Email Capture"

## Paso 2: Habilitar la API de Google Sheets

1. En el menú lateral, ve a **APIs y servicios** > **Biblioteca**
2. Busca "Google Sheets API"
3. Haz clic en "Habilitar"

## Paso 3: Crear una Cuenta de Servicio

1. Ve a **APIs y servicios** > **Credenciales**
2. Haz clic en **Crear credenciales** > **Cuenta de servicio**
3. Completa los datos:
   - Nombre: `fonocaroh-sheets-service`
   - ID: Se genera automáticamente
   - Descripción: "Cuenta de servicio para almacenar emails de suscriptores"
4. Haz clic en **Crear y continuar**
5. En "Otorgar acceso a este proyecto", selecciona el rol **Editor**
6. Haz clic en **Continuar** y luego en **Listo**

## Paso 4: Descargar las Credenciales JSON

1. En la lista de cuentas de servicio, encuentra la que acabas de crear
2. Haz clic en el email de la cuenta de servicio
3. Ve a la pestaña **Claves**
4. Haz clic en **Agregar clave** > **Crear clave nueva**
5. Selecciona el formato **JSON**
6. Haz clic en **Crear** (se descargará un archivo JSON)
7. **IMPORTANTE**: Guarda este archivo en un lugar seguro

## Paso 5: Crear el Google Sheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Nómbrala: "FONOCAROH - Suscriptores"
4. Renombra la primera pestaña a: **Suscriptores**
5. En la fila 1 (encabezados), escribe:
   - Columna A: `Nombre`
   - Columna B: `Email`
   - Columna C: `Fecha de Suscripción`
6. Copia el **ID del spreadsheet** de la URL:
   ```
   https://docs.google.com/spreadsheets/d/[ESTE_ES_EL_ID]/edit

   1Gi84X6daoP0RpIhTi5KJ2wOYPNgEI5txqe7tRO_8WWI
   ```

## Paso 6: Compartir el Sheet con la Cuenta de Servicio

1. En tu Google Sheet, haz clic en **Compartir** (esquina superior derecha)
2. En el campo de email, pega el email de la cuenta de servicio
   - Lo encuentras en el archivo JSON descargado, campo `client_email`
   - Tiene un formato como: `nombre@proyecto.iam.gserviceaccount.com`
3. Selecciona el rol **Editor**
4. **DESACTIVA** la opción "Notificar a las personas"
5. Haz clic en **Compartir**

## Paso 7: Configurar las Variables de Entorno

1. Abre el archivo JSON de credenciales que descargaste
2. Copia **TODO** el contenido del archivo
3. Crea o edita el archivo `.env` en la raíz del proyecto
4. Agrega las siguientes variables:

```env
# ID del Google Sheet (de la URL)
GOOGLE_SHEETS_ID=1AbCd-EfGhIjKlMnOpQrStUvWxYz

# Credenciales completas (JSON en una sola línea)
GOOGLE_SHEETS_CREDENTIALS={"type":"service_account","project_id":"tu-proyecto","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...@....iam.gserviceaccount.com","client_id":"...","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"..."}
```

### IMPORTANTE sobre el Private Key

El campo `private_key` en el JSON contiene saltos de línea (`\n`). Estos DEBEN mantenerse cuando copies el JSON completo a la variable de entorno.

## Paso 8: Verificar la Configuración

1. Reinicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Abre tu sitio web y prueba el popup de suscripción

3. Verifica que el email se agregue correctamente al Google Sheet

## Estructura del Google Sheet

El sistema agregará automáticamente nuevas filas con:
- **Columna A**: Nombre del suscriptor
- **Columna B**: Email del suscriptor
- **Columna C**: Fecha y hora de suscripción (formato: DD/MM/YYYY, HH:MM:SS)

## Solución de Problemas

### Error: "Faltan variables de entorno"
- Verifica que ambas variables estén configuradas en `.env`
- Reinicia el servidor después de modificar `.env`

### Error: "The caller does not have permission"
- Asegúrate de haber compartido el Sheet con el email de la cuenta de servicio
- Verifica que el rol sea **Editor**

### Error: "Unable to parse range"
- Verifica que la pestaña se llame exactamente **Suscriptores**
- O modifica el código en `server/api/subscribe.post.ts` línea 58:
  ```typescript
  range: 'TuNombreDeHoja!A:C'
  ```

### Los emails no se guardan
- Revisa los logs del servidor (consola)
- Verifica que el ID del spreadsheet sea correcto
- Asegúrate de que el JSON de credenciales esté completo y bien formateado

## Seguridad

- **NUNCA** subas el archivo `.env` a Git (ya está en `.gitignore`)
- **NUNCA** compartas las credenciales de la cuenta de servicio
- En producción, usa variables de entorno del hosting (no archivos `.env`)
- La cuenta de servicio solo debe tener acceso al Sheet necesario

## Producción (Hostinger u otro hosting)

Cuando despliegues a producción:

1. Ve al panel de control de tu hosting
2. Busca la sección de **Variables de Entorno** o **Environment Variables**
3. Agrega las dos variables:
   - `GOOGLE_SHEETS_ID`
   - `GOOGLE_SHEETS_CREDENTIALS`
4. Guarda y reinicia la aplicación

## Automatizaciones Adicionales (Opcional)

Puedes configurar Google Sheets para:
- Enviar notificaciones automáticas cuando llegue un nuevo email
- Crear informes semanales/mensuales
- Integrar con otras herramientas de marketing (Mailchimp, etc.)

Usa **Apps Script** de Google Sheets para estas automatizaciones.
