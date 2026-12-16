export const useNewsletter = () => {
  const subscribers = ref<any[]>([])
  const loading = ref(false)
  const subscriberCount = ref(0)

  const loadSubscribers = async () => {
    loading.value = true
    try {
      const data = await $fetch('/api/admin/newsletter/audience')
      subscribers.value = data.contacts || []
      subscriberCount.value = data.total || 0
    } catch (err) {
      console.error('Error loading subscribers:', err)
      subscribers.value = []
      subscriberCount.value = 0
    } finally {
      loading.value = false
    }
  }

  const sendCampaign = async (subject: string, content: string, productIds?: string[]) => {
    const data = await $fetch('/api/admin/newsletter/campaign', {
      method: 'POST',
      body: { subject, content, productIds }
    })
    return data
  }

  const sendTestEmail = async (subject: string, content: string, productIds?: string[]) => {
    const data = await $fetch('/api/admin/newsletter/test-email', {
      method: 'POST',
      body: { subject, content, productIds }
    })
    return data
  }

  return {
    subscribers,
    loading,
    subscriberCount,
    loadSubscribers,
    sendCampaign,
    sendTestEmail
  }
}
