import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, name } = body || {}

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    throw createError({ statusCode: 400, statusMessage: 'Email invalido' })
  }

  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.resendAudienceId) {
    throw createError({ statusCode: 500, statusMessage: 'Configuracion de email no disponible' })
  }

  const resend = new Resend(config.resendApiKey as string)

  try {
    const contact = await resend.contacts.create({
      audienceId: config.resendAudienceId as string,
      email: email.trim().toLowerCase(),
      firstName: (name || '').trim() || undefined,
      unsubscribed: false
    })

    return { success: true, contactId: contact.data?.id }
  } catch (err: any) {
    // Resend returns error if contact already exists - treat as success
    if (err?.statusCode === 409 || err?.message?.includes('already exists')) {
      return { success: true, alreadySubscribed: true }
    }
    console.error('Error creating contact in Resend:', err)
    throw createError({ statusCode: 500, statusMessage: 'Error al suscribir' })
  }
})
