export interface PaymentMethod {
  id: string
  name: string
  description: string
  icon: string
  fees: number
  popular?: boolean
  secure?: boolean
}

export const usePayments = () => {
  const isProcessing = ref(false)
  const config = useRuntimeConfig()

  const allMethods: PaymentMethod[] = [
    {
      id: 'webpay',
      name: 'WebPay Plus',
      description: 'Débito y crédito via Transbank',
      icon: '🏦',
      fees: 0,
      secure: true
    }
  ]

  // Mercado Pago deshabilitado temporalmente: falta configurar el webhook
  // secret de produccion, sin el cual los pagos nunca se confirman.
  // Only show payment methods that have credentials configured
  const enabledIds: string[] = []
  if (config.public.webpayEnabled) enabledIds.push('webpay')

  const availablePaymentMethods = ref<PaymentMethod[]>(
    allMethods.filter(m => enabledIds.includes(m.id))
  )

  const createPaymentOrder = async (orderData: {
    orderId: string
    orderNumber: string
    items: any[]
    customer: any
    total: number
    paymentMethod: string
  }) => {
    isProcessing.value = true
    try {
      if (orderData.paymentMethod === 'mercadopago') {
        const response = await $fetch<{ initPoint?: string }>('/api/payments/mercadopago/create-preference', {
          method: 'POST',
          body: {
            orderId: orderData.orderId,
            orderNumber: orderData.orderNumber,
            items: orderData.items,
            customer: orderData.customer,
            total: orderData.total
          }
        })

        // Redirect to MercadoPago checkout
        if (response.initPoint) {
          window.location.href = response.initPoint
        }

        return response
      }

      if (orderData.paymentMethod === 'webpay') {
        const response = await $fetch<{ url?: string; token?: string }>('/api/payments/webpay/create-transaction', {
          method: 'POST',
          body: {
            orderId: orderData.orderId
          }
        })

        // Redirect to Webpay
        if (response.url && response.token) {
          // Create a form and submit it (Webpay requires POST)
          const form = document.createElement('form')
          form.method = 'POST'
          form.action = response.url
          const input = document.createElement('input')
          input.type = 'hidden'
          input.name = 'token_ws'
          input.value = response.token
          form.appendChild(input)
          document.body.appendChild(form)
          form.submit()
        }

        return response
      }

      throw new Error('Método de pago no soportado')
    } catch (err: any) {
      console.error('Payment error:', err)
      throw err
    } finally {
      isProcessing.value = false
    }
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  return {
    availablePaymentMethods,
    isProcessing,
    createPaymentOrder,
    formatPrice
  }
}
