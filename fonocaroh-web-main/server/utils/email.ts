import { Resend } from 'resend'

interface OrderEmailData {
  orderNumber: string
  customer: {
    name: string
    email: string
    phone?: string
    rut?: string
  }
  shipping: {
    address: string
    city: string
    region: string
    comments?: string
  }
  items: {
    productId: string
    name: string
    price: number
    quantity: number
    imageUrl?: string
  }[]
  totals: {
    subtotal: number
    discount: number
    shipping: number
    total: number
  }
  paymentMethod: string
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatPriceCLP(price: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

function getPaymentMethodLabel(method: string): string {
  const labels: Record<string, string> = {
    mercadopago: 'Mercado Pago',
    webpay: 'WebPay Plus'
  }
  return labels[method] || escapeHtml(method)
}

function buildOrderItemsHtml(items: OrderEmailData['items']): string {
  return items.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
        ${escapeHtml(item.name)}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">
        ${item.quantity}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
        ${formatPriceCLP(item.price)}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: 600;">
        ${formatPriceCLP(item.price * item.quantity)}
      </td>
    </tr>
  `).join('')
}

function buildCustomerConfirmationHtml(order: OrderEmailData): string {
  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #9333ea, #ec4899); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">FONOCAROH</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Confirmacion de Pedido</p>
      </div>

      <!-- Content -->
      <div style="padding: 32px;">
        <p style="color: #374151; font-size: 16px;">Hola <strong>${escapeHtml(order.customer.name)}</strong>,</p>
        <p style="color: #374151;">Tu pedido <strong>#${order.orderNumber}</strong> ha sido confirmado exitosamente.</p>

        <!-- Products Table -->
        <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
          <thead>
            <tr style="background-color: #f9fafb;">
              <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e5e7eb; color: #6b7280; font-size: 13px;">Producto</th>
              <th style="padding: 12px; text-align: center; border-bottom: 2px solid #e5e7eb; color: #6b7280; font-size: 13px;">Cant.</th>
              <th style="padding: 12px; text-align: right; border-bottom: 2px solid #e5e7eb; color: #6b7280; font-size: 13px;">Precio</th>
              <th style="padding: 12px; text-align: right; border-bottom: 2px solid #e5e7eb; color: #6b7280; font-size: 13px;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${buildOrderItemsHtml(order.items)}
          </tbody>
        </table>

        <!-- Totals -->
        <div style="background-color: #f9fafb; border-radius: 8px; padding: 16px; margin: 16px 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Subtotal:</span>
            <span style="color: #374151;">${formatPriceCLP(order.totals.subtotal)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Envio:</span>
            <span style="color: #16a34a; font-weight: 600;">${order.totals.shipping > 0 ? formatPriceCLP(order.totals.shipping) : 'GRATIS'}</span>
          </div>
          ${order.totals.discount > 0 ? `
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Descuento:</span>
            <span style="color: #dc2626;">-${formatPriceCLP(order.totals.discount)}</span>
          </div>` : ''}
          <div style="border-top: 2px solid #e5e7eb; padding-top: 12px; margin-top: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span style="font-size: 18px; font-weight: 700; color: #111827;">Total:</span>
              <span style="font-size: 18px; font-weight: 700; color: #9333ea;">${formatPriceCLP(order.totals.total)}</span>
            </div>
          </div>
        </div>

        <!-- Shipping Info -->
        <div style="margin-top: 24px; padding: 16px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h3 style="margin: 0 0 12px; color: #374151; font-size: 16px;">Direccion de Envio</h3>
          <p style="margin: 0; color: #6b7280;">${escapeHtml(order.shipping.address)}</p>
          <p style="margin: 4px 0 0; color: #6b7280;">${escapeHtml(order.shipping.city)}, ${escapeHtml(order.shipping.region)}</p>
          ${order.shipping.comments ? `<p style="margin: 8px 0 0; color: #6b7280; font-style: italic;">Nota: ${escapeHtml(order.shipping.comments)}</p>` : ''}
        </div>

        <!-- Payment Method -->
        <p style="margin-top: 16px; color: #6b7280; font-size: 14px;">Metodo de pago: <strong>${getPaymentMethodLabel(order.paymentMethod)}</strong></p>

        <p style="margin-top: 24px; color: #374151;">Si tienes alguna pregunta sobre tu pedido, no dudes en contactarnos.</p>
      </div>

      <!-- Footer -->
      <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="margin: 0; color: #9ca3af; font-size: 13px;">FONOCAROH - Formacion de Excelencia en Neurorehabilitacion</p>
        <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px;">fonocaroh@gmail.com | fonocaroh.com</p>
      </div>
    </div>
  </body>
  </html>`
}

function buildAdminNotificationHtml(order: OrderEmailData): string {
  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <div style="background: #111827; padding: 24px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 20px;">Nuevo Pedido Recibido</h1>
        <p style="color: #9ca3af; margin: 8px 0 0;">#${order.orderNumber} - ${formatPriceCLP(order.totals.total)}</p>
      </div>

      <div style="padding: 24px;">
        <!-- Customer -->
        <h3 style="color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px;">Datos del Cliente</h3>
        <p style="margin: 4px 0; color: #374151;"><strong>Nombre:</strong> ${escapeHtml(order.customer.name)}</p>
        <p style="margin: 4px 0; color: #374151;"><strong>Email:</strong> ${escapeHtml(order.customer.email)}</p>
        ${order.customer.phone ? `<p style="margin: 4px 0; color: #374151;"><strong>Telefono:</strong> ${escapeHtml(order.customer.phone)}</p>` : ''}
        ${order.customer.rut ? `<p style="margin: 4px 0; color: #374151;"><strong>RUT:</strong> ${escapeHtml(order.customer.rut)}</p>` : ''}

        <!-- Products -->
        <h3 style="color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-top: 24px;">Productos</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
              <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 13px;">Producto</th>
              <th style="padding: 8px; text-align: center; border-bottom: 1px solid #e5e7eb; font-size: 13px;">Cant.</th>
              <th style="padding: 8px; text-align: right; border-bottom: 1px solid #e5e7eb; font-size: 13px;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${escapeHtml(item.name)}</td>
                <td style="padding: 8px; text-align: center; border-bottom: 1px solid #f3f4f6;">${item.quantity}</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #f3f4f6;">${formatPriceCLP(item.price * item.quantity)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <p style="text-align: right; font-size: 18px; font-weight: 700; color: #9333ea; margin-top: 16px;">
          Total: ${formatPriceCLP(order.totals.total)}
        </p>

        <!-- Shipping -->
        <h3 style="color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-top: 24px;">Direccion de Envio</h3>
        <p style="margin: 4px 0; color: #374151;">${escapeHtml(order.shipping.address)}</p>
        <p style="margin: 4px 0; color: #374151;">${escapeHtml(order.shipping.city)}, ${escapeHtml(order.shipping.region)}</p>
        ${order.shipping.comments ? `<p style="margin: 4px 0; color: #6b7280; font-style: italic;">Nota: ${escapeHtml(order.shipping.comments)}</p>` : ''}

        <!-- Payment -->
        <p style="margin-top: 16px; color: #374151;"><strong>Metodo de pago:</strong> ${getPaymentMethodLabel(order.paymentMethod)}</p>
      </div>
    </div>
  </body>
  </html>`
}

export async function sendOrderConfirmation(order: OrderEmailData) {
  const config = useRuntimeConfig()

  if (!config.resendApiKey) {
    console.warn('Resend API key not configured, skipping order confirmation email')
    return
  }

  const resend = new Resend(config.resendApiKey as string)

  const { error } = await resend.emails.send({
    from: 'FONOCAROH <pedidos@fonocaroh.com>',
    to: order.customer.email,
    subject: `Confirmacion de pedido ${order.orderNumber} - FONOCAROH`,
    html: buildCustomerConfirmationHtml(order)
  })

  if (error) {
    console.error(`Error sending order confirmation email for ${order.orderNumber}:`, error)
  }
}

export async function sendOrderNotificationToAdmin(order: OrderEmailData) {
  const config = useRuntimeConfig()

  if (!config.resendApiKey) {
    console.warn('Resend API key not configured, skipping admin notification email')
    return
  }

  const resend = new Resend(config.resendApiKey as string)

  const { error } = await resend.emails.send({
    from: 'FONOCAROH <pedidos@fonocaroh.com>',
    to: 'fonocaroh@gmail.com',
    subject: `Nuevo pedido ${order.orderNumber} - ${formatPriceCLP(order.totals.total)}`,
    html: buildAdminNotificationHtml(order)
  })

  if (error) {
    console.error(`Error sending admin notification email for ${order.orderNumber}:`, error)
  }
}

// --- Newsletter / Marketing Email Templates ---

interface ProductEmailData {
  name: string
  description: string
  price: number
  imageUrl?: string
  slug?: string
  originalPrice?: number
}

function buildUnsubscribeFooter(): string {
  return `
    <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: #9ca3af; font-size: 13px;">FONOCAROH - Formacion de Excelencia en Neurorehabilitacion</p>
      <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px;">fonocaroh@gmail.com | fonocaroh.com</p>
      <p style="margin: 12px 0 0;">
        <a href="https://fonocaroh.com/api/newsletter/unsubscribe?email={{email}}" style="color: #9ca3af; font-size: 11px; text-decoration: underline;">
          Desuscribirme de estos correos
        </a>
      </p>
    </div>`
}

export function buildNewProductEmailHtml(product: ProductEmailData): string {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price
  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <div style="background: linear-gradient(135deg, #9333ea, #ec4899); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">FONOCAROH</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Nuevo Producto Disponible</p>
      </div>

      <div style="padding: 32px;">
        ${product.imageUrl ? `
        <div style="text-align: center; margin-bottom: 24px;">
          <img src="${product.imageUrl}" alt="${product.name}" style="max-width: 100%; height: auto; border-radius: 12px; max-height: 300px; object-fit: cover;" />
        </div>` : ''}

        <h2 style="color: #111827; font-size: 22px; margin: 0 0 12px;">${escapeHtml(product.name)}</h2>
        <p style="color: #6b7280; font-size: 15px; line-height: 1.6;">${escapeHtml(product.description)}</p>

        <div style="margin: 24px 0; padding: 16px; background-color: #f9fafb; border-radius: 8px; text-align: center;">
          ${hasDiscount ? `<span style="color: #9ca3af; text-decoration: line-through; font-size: 16px; margin-right: 8px;">${formatPriceCLP(product.originalPrice!)}</span>` : ''}
          <span style="color: #9333ea; font-size: 24px; font-weight: 700;">${formatPriceCLP(product.price)}</span>
        </div>

        <div style="text-align: center; margin-top: 24px;">
          <a href="https://fonocaroh.com/productos/${product.slug || ''}" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #9333ea, #ec4899); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
            Ver Producto
          </a>
        </div>
      </div>

      ${buildUnsubscribeFooter()}
    </div>
  </body>
  </html>`
}

export function buildCampaignEmailHtml(subject: string, content: string, products?: ProductEmailData[]): string {
  const productsHtml = products && products.length > 0
    ? `<div style="margin-top: 32px;">
        <h3 style="color: #374151; font-size: 18px; margin-bottom: 16px;">Productos Destacados</h3>
        ${products.map(p => `
          <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
            <div style="display: flex; align-items: center;">
              ${p.imageUrl ? `<img src="${p.imageUrl}" alt="${p.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px; margin-right: 16px;" />` : ''}
              <div>
                <h4 style="margin: 0 0 4px; color: #111827; font-size: 16px;">${escapeHtml(p.name)}</h4>
                <p style="margin: 0; color: #9333ea; font-weight: 700; font-size: 16px;">${formatPriceCLP(p.price)}</p>
              </div>
            </div>
          </div>
        `).join('')}
        <div style="text-align: center; margin-top: 16px;">
          <a href="https://fonocaroh.com/productos" style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #9333ea, #ec4899); color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">
            Ver Todos los Productos
          </a>
        </div>
      </div>`
    : ''

  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <div style="background: linear-gradient(135deg, #9333ea, #ec4899); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">FONOCAROH</h1>
      </div>

      <div style="padding: 32px;">
        <div style="color: #374151; font-size: 15px; line-height: 1.7;">
          ${content}
        </div>
        ${productsHtml}
      </div>

      ${buildUnsubscribeFooter()}
    </div>
  </body>
  </html>`
}

const statusLabels: Record<string, string> = {
  pendiente: 'Pendiente',
  pagado: 'Pagado',
  procesando: 'En Proceso',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado'
}

export function buildShippingUpdateEmailHtml(order: OrderEmailData, newStatus: string): string {
  const statusMessages: Record<string, string> = {
    procesando: 'Estamos preparando tu pedido para envio.',
    enviado: 'Tu pedido ha sido enviado! Pronto lo recibiras en tu direccion.',
    entregado: 'Tu pedido ha sido entregado. Esperamos que disfrutes tus productos!',
    cancelado: 'Tu pedido ha sido cancelado. Si tienes preguntas, contactanos.'
  }

  const message = statusMessages[newStatus] || `El estado de tu pedido ha cambiado a: ${statusLabels[newStatus] || newStatus}`

  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <div style="background: linear-gradient(135deg, #9333ea, #ec4899); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">FONOCAROH</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Actualizacion de Pedido</p>
      </div>

      <div style="padding: 32px;">
        <p style="color: #374151; font-size: 16px;">Hola <strong>${escapeHtml(order.customer.name)}</strong>,</p>
        <p style="color: #374151; font-size: 15px;">${message}</p>

        <div style="margin: 24px 0; padding: 20px; background-color: #f9fafb; border-radius: 8px; text-align: center;">
          <p style="margin: 0 0 4px; color: #6b7280; font-size: 13px;">Pedido</p>
          <p style="margin: 0; color: #111827; font-size: 18px; font-weight: 700;">#${order.orderNumber}</p>
          <div style="margin-top: 12px; display: inline-block; padding: 6px 16px; background-color: #9333ea; color: white; border-radius: 20px; font-size: 14px; font-weight: 600;">
            ${statusLabels[newStatus] || newStatus}
          </div>
        </div>

        <h3 style="color: #374151; font-size: 15px; margin-top: 24px;">Resumen del pedido:</h3>
        ${order.items.map(item => `
          <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6;">
            <span style="color: #374151;">${escapeHtml(item.name)} x${item.quantity}</span>
            <span style="color: #374151; font-weight: 600;">${formatPriceCLP(item.price * item.quantity)}</span>
          </div>
        `).join('')}
        <div style="display: flex; justify-content: space-between; padding: 12px 0; border-top: 2px solid #e5e7eb; margin-top: 8px;">
          <span style="color: #111827; font-weight: 700; font-size: 16px;">Total</span>
          <span style="color: #9333ea; font-weight: 700; font-size: 16px;">${formatPriceCLP(order.totals.total)}</span>
        </div>

        <p style="margin-top: 24px; color: #374151;">Si tienes alguna pregunta, no dudes en contactarnos a fonocaroh@gmail.com</p>
      </div>

      <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="margin: 0; color: #9ca3af; font-size: 13px;">FONOCAROH - Formacion de Excelencia en Neurorehabilitacion</p>
        <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px;">fonocaroh@gmail.com | fonocaroh.com</p>
      </div>
    </div>
  </body>
  </html>`
}

export function buildFollowUpEmailHtml(order: OrderEmailData): string {
  return `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6;">
    <div style="max-width: 600px; margin: 0 auto; background: white;">
      <div style="background: linear-gradient(135deg, #9333ea, #ec4899); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">FONOCAROH</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Gracias por tu compra</p>
      </div>

      <div style="padding: 32px;">
        <p style="color: #374151; font-size: 16px;">Hola <strong>${escapeHtml(order.customer.name)}</strong>,</p>
        <p style="color: #374151; font-size: 15px; line-height: 1.6;">
          Esperamos que estes disfrutando de tu compra. Nos encantaria saber tu experiencia con los productos que adquiriste.
        </p>

        <div style="margin: 24px 0; padding: 20px; background: linear-gradient(135deg, #faf5ff, #fdf2f8); border-radius: 12px;">
          <h3 style="margin: 0 0 12px; color: #374151; font-size: 16px;">Tu pedido #${order.orderNumber}</h3>
          ${order.items.map(item => `
            <p style="margin: 4px 0; color: #6b7280; font-size: 14px;">- ${escapeHtml(item.name)}</p>
          `).join('')}
        </div>

        <p style="color: #374151; font-size: 15px; line-height: 1.6;">
          Si tienes preguntas o necesitas ayuda con tus productos, estamos aqui para ti.
        </p>

        <div style="text-align: center; margin-top: 24px;">
          <a href="https://fonocaroh.com/productos" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #9333ea, #ec4899); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
            Ver mas productos
          </a>
        </div>
      </div>

      <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="margin: 0; color: #9ca3af; font-size: 13px;">FONOCAROH - Formacion de Excelencia en Neurorehabilitacion</p>
        <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px;">fonocaroh@gmail.com | fonocaroh.com</p>
      </div>
    </div>
  </body>
  </html>`
}

// --- Batch sending to audience ---

export async function getAudienceContacts(): Promise<{ id: string; email: string; firstName?: string; unsubscribed: boolean; createdAt: string }[]> {
  const config = useRuntimeConfig()
  if (!config.resendApiKey || !config.resendAudienceId) return []

  const resend = new Resend(config.resendApiKey as string)
  const response = await resend.contacts.list({ audienceId: config.resendAudienceId as string })
  return (response.data?.data || []) as any[]
}

export async function sendBatchToAudience(subject: string, htmlBuilder: (email: string) => string): Promise<number> {
  const config = useRuntimeConfig()
  if (!config.resendApiKey || !config.resendAudienceId) {
    console.warn('Resend not configured for batch sending')
    return 0
  }

  const resend = new Resend(config.resendApiKey as string)
  const contacts = await getAudienceContacts()
  const activeContacts = contacts.filter(c => !c.unsubscribed)

  if (activeContacts.length === 0) return 0

  // Send in batches of 100
  const BATCH_SIZE = 100
  let totalSent = 0

  for (let i = 0; i < activeContacts.length; i += BATCH_SIZE) {
    const batch = activeContacts.slice(i, i + BATCH_SIZE)
    const emails = batch.map(contact => ({
      from: 'FONOCAROH <novedades@fonocaroh.com>',
      to: contact.email,
      subject,
      html: htmlBuilder(contact.email)
    }))

    await resend.batch.send(emails)
    totalSent += batch.length
  }

  return totalSent
}
