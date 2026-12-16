import { google } from 'googleapis'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { nombre, email, whatsapp, pais, respuestas, nivel_recomendado, utm } = body

    // Validación
    if (!nombre || nombre.trim().length < 2) {
      throw createError({ statusCode: 400, message: 'Nombre inválido' })
    }
    if (!email || !email.includes('@')) {
      throw createError({ statusCode: 400, message: 'Email inválido' })
    }
    if (!whatsapp || whatsapp.trim().length < 6) {
      throw createError({ statusCode: 400, message: 'WhatsApp inválido' })
    }

    const spreadsheetId = process.env.GOOGLE_SHEETS_ID
    const credentials = process.env.GOOGLE_SHEETS_CREDENTIALS

    if (!spreadsheetId || !credentials) {
      console.error('Faltan variables de entorno para Google Sheets')
      throw createError({ statusCode: 500, message: 'Error de configuración del servidor' })
    }

    let parsedCredentials
    try {
      parsedCredentials = JSON.parse(credentials)
    } catch {
      throw createError({ statusCode: 500, message: 'Credenciales JSON inválidas' })
    }

    const auth = new google.auth.GoogleAuth({
      credentials: parsedCredentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    })

    const sheets = google.sheets({ version: 'v4', auth })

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

    // Guardar en hoja "QuizFBM" con todas las respuestas y datos
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'QuizFBM!A:K',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          nombre,
          email,
          whatsapp,
          pais,
          respuestas?.profesion || '',
          respuestas?.experiencia || '',
          respuestas?.equipo || '',
          respuestas?.objetivo || '',
          nivel_recomendado || '',
          utm ? `${utm.source || ''}|${utm.medium || ''}|${utm.campaign || ''}|${utm.content || ''}|${utm.term || ''}` : '',
          timestamp
        ]]
      }
    })

    console.log(`Quiz lead capturado: ${nombre} (${email}) → Nivel ${nivel_recomendado}`)

    return { success: true, message: 'Lead capturado correctamente' }

  } catch (error: any) {
    console.error('Error al procesar quiz lead:', error)
    if (error.statusCode) throw error
    throw createError({ statusCode: 500, message: 'Error al procesar el lead' })
  }
})
