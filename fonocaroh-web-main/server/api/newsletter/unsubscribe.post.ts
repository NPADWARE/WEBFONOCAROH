import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, contactId } = body || {}

  if (!email && !contactId) {
    throw createError({ statusCode: 400, statusMessage: 'Se requiere email o contactId' })
  }

  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.resendAudienceId) {
    throw createError({ statusCode: 500, statusMessage: 'Configuracion de email no disponible' })
  }

  const resend = new Resend(config.resendApiKey as string)
  const audienceId = config.resendAudienceId as string

  try {
    if (contactId) {
      await resend.contacts.update({
        audienceId,
        id: contactId,
        unsubscribed: true
      })
    } else {
      // Find contact by email first
      const contacts = await resend.contacts.list({ audienceId })
      const contact = contacts.data?.data?.find(
        (c: any) => c.email.toLowerCase() === email.trim().toLowerCase()
      )
      if (contact) {
        await resend.contacts.update({
          audienceId,
          id: contact.id,
          unsubscribed: true
        })
      }
    }

    return { success: true }
  } catch (err: any) {
    console.error('Error unsubscribing contact:', err)
    throw createError({ statusCode: 500, statusMessage: 'Error al desuscribir' })
  }
})
