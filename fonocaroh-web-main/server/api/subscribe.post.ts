import { google } from 'googleapis'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, email } = body

    // Validación básica
    if (!name || name.trim().length < 2) {
      throw createError({
        statusCode: 400,
        message: 'Nombre inválido'
      })
    }

    if (!email || !email.includes('@')) {
      throw createError({
        statusCode: 400,
        message: 'Email inválido'
      })
    }

    // Configuración de Google Sheets
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID
    const credentials = process.env.GOOGLE_SHEETS_CREDENTIALS

    if (!spreadsheetId) {
      console.error('❌ Falta GOOGLE_SHEETS_ID en las variables de entorno')
      throw createError({
        statusCode: 500,
        message: 'Error de configuración del servidor - Spreadsheet ID no configurado'
      })
    }

    if (!credentials) {
      console.error('❌ Falta GOOGLE_SHEETS_CREDENTIALS en las variables de entorno')
      throw createError({
        statusCode: 500,
        message: 'Error de configuración del servidor - Credenciales no configuradas'
      })
    }

    // Parsear las credenciales JSON
    let parsedCredentials
    try {
      parsedCredentials = JSON.parse(credentials)
    } catch (parseError: any) {
      console.error('❌ Error al parsear GOOGLE_SHEETS_CREDENTIALS:', parseError.message)
      console.error('Primeros 100 caracteres de credentials:', credentials.substring(0, 100))
      throw createError({
        statusCode: 500,
        message: 'Error de configuración del servidor - Credenciales JSON inválidas'
      })
    }

    const auth = new google.auth.GoogleAuth({
      credentials: parsedCredentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    })

    const sheets = google.sheets({ version: 'v4', auth })

    // Obtener la fecha y hora actual
    const now = new Date()
    const timestamp = now.toLocaleString('es-CL', {
      timeZone: 'America/Santiago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })

    // Agregar los datos a la hoja de cálculo
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Suscriptores!A:C', // Columnas: Nombre, Email, Fecha
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[name, email, timestamp]]
      }
    })

    console.log(`Suscriptor agregado exitosamente: ${name} (${email})`)

    return {
      success: true,
      message: 'Suscripción exitosa'
    }

  } catch (error: any) {
    console.error('Error al procesar suscripción:', error)

    // Si es un error que ya lanzamos, re-lanzarlo
    if (error.statusCode) {
      throw error
    }

    // Error genérico
    throw createError({
      statusCode: 500,
      message: 'Error al procesar la suscripción'
    })
  }
})
