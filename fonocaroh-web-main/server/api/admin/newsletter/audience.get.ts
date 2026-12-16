export default defineEventHandler(async () => {
  const contacts = await getAudienceContacts()

  const activeCount = contacts.filter(c => !c.unsubscribed).length

  return {
    contacts: contacts.map(c => ({
      id: c.id,
      email: c.email,
      firstName: c.firstName,
      unsubscribed: c.unsubscribed,
      createdAt: c.createdAt
    })),
    total: contacts.length,
    active: activeCount,
    unsubscribed: contacts.length - activeCount
  }
})
