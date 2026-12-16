<template>
  <div class="newsletter-landing">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container-custom">
        <div class="hero-content">
          <!-- Icono de newsletter -->
          <div class="newsletter-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>

          <h1 class="hero-title">
            <span class="block">Mantente al día con</span>
            <span class="block gradient-text">las últimas novedades</span>
          </h1>

          <p class="hero-description">
            Recibe contenido exclusivo, protocolos actualizados, casos clínicos reales y lanzamientos de nuevas herramientas directamente en tu correo. Todo diseñado por y para fonoaudiólogos.
          </p>

          <!-- Formulario de suscripción -->
          <div class="subscription-form-container">
            <form @submit.prevent="handleSubmit" class="subscription-form">
              <div class="form-row">
                <div class="form-group">
                  <input
                    type="text"
                    v-model="formData.name"
                    placeholder="Tu nombre completo"
                    required
                    class="form-input"
                  >
                </div>
                <div class="form-group">
                  <input
                    type="email"
                    v-model="formData.email"
                    placeholder="Tu correo electrónico"
                    required
                    class="form-input"
                  >
                </div>
              </div>
              <button type="submit" class="btn-submit" :disabled="isSubmitting">
                <span v-if="!isSubmitting">Suscribirme Ahora</span>
                <span v-else>Procesando...</span>
                <svg v-if="!isSubmitting" class="btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </button>
            </form>

            <!-- Mensaje de éxito -->
            <div v-if="showSuccess" class="success-message">
              <svg class="success-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p>¡Bienvenido a la comunidad FONOCAROH! Revisa tu correo para confirmar tu suscripción.</p>
            </div>

            <!-- Mensaje de error -->
            <div v-if="showError" class="error-message">
              <p>{{ errorMessage }}</p>
            </div>

            <p class="privacy-note">
              <svg class="lock-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
              Tu información está protegida. No compartimos tu correo con terceros.
            </p>
          </div>

          <!-- Trust indicators -->
          <div class="trust-indicators">
            <div class="trust-item">
              <svg class="trust-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span>+2,500 fonoaudiólogos</span>
            </div>
            <div class="trust-divider"></div>
            <div class="trust-item">
              <svg class="trust-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <span>Contenido semanal</span>
            </div>
            <div class="trust-divider"></div>
            <div class="trust-item">
              <svg class="trust-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>100% gratis</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="benefits-section">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="section-title">¿Qué recibirás en tu correo?</h2>
          <p class="section-description">
            Contenido exclusivo diseñado para impulsar tu desarrollo profesional
          </p>
        </div>

        <div class="benefits-grid">
          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Protocolos Actualizados</h3>
            <p class="benefit-description">
              Accede a los protocolos más recientes basados en evidencia científica actualizada.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Casos Clínicos Reales</h3>
            <p class="benefit-description">
              Aprende de casos clínicos documentados con estrategias de intervención probadas.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Lanzamientos Exclusivos</h3>
            <p class="benefit-description">
              Sé el primero en enterarte de nuevas aplicaciones, cursos y herramientas.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Ofertas y Descuentos</h3>
            <p class="benefit-description">
              Accede a descuentos exclusivos para suscriptores en cursos y aplicaciones.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Recursos Descargables</h3>
            <p class="benefit-description">
              Materiales imprimibles, plantillas y guías de referencia rápida para tu consultorio.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Tendencias del Sector</h3>
            <p class="benefit-description">
              Mantente informado sobre las últimas investigaciones y tendencias en fonoaudiología.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Proof Section -->
    <section class="social-proof-section">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="section-title">Lo que dicen nuestros suscriptores</h2>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="testimonial-rating">
              <svg v-for="n in 5" :key="n" class="star-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            </div>
            <p class="testimonial-text">
              "El contenido que envían por correo es oro puro. Los protocolos son directamente aplicables en mi consultorio."
            </p>
            <div class="testimonial-author">
              <div class="author-info">
                <p class="author-name">María Rodríguez</p>
                <p class="author-role">Fonoaudióloga Clínica</p>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-rating">
              <svg v-for="n in 5" :key="n" class="star-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            </div>
            <p class="testimonial-text">
              "Siempre me entero primero de las nuevas herramientas. Los descuentos exclusivos son un plus increíble."
            </p>
            <div class="testimonial-author">
              <div class="author-info">
                <p class="author-name">Carlos Mendoza</p>
                <p class="author-role">Director de Centro de Rehabilitación</p>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-rating">
              <svg v-for="n in 5" :key="n" class="star-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            </div>
            <p class="testimonial-text">
              "Los casos clínicos son mi parte favorita. Aprender de la experiencia de otros colegas es invaluable."
            </p>
            <div class="testimonial-author">
              <div class="author-info">
                <p class="author-name">Andrea Silva</p>
                <p class="author-role">Fonoaudióloga Especialista en Deglución</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="section-title">Preguntas Frecuentes</h2>
        </div>

        <div class="faq-container">
          <div class="faq-item" v-for="(faq, index) in faqs" :key="index">
            <button class="faq-question" @click="toggleFaq(index)" :class="{ active: activeFaq === index }">
              <span>{{ faq.question }}</span>
              <svg class="faq-icon" :class="{ rotated: activeFaq === index }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div class="faq-answer" :class="{ active: activeFaq === index }">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="final-cta-section">
      <div class="container-custom">
        <div class="final-cta-content">
          <h2 class="final-cta-title">¿Listo para llevar tu práctica al siguiente nivel?</h2>
          <p class="final-cta-description">
            Únete a más de 2,500 fonoaudiólogos que ya están recibiendo contenido exclusivo cada semana.
          </p>
          <a href="#hero" class="btn-final-cta">
            Suscribirme Gratis
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// SEO Meta Tags
useHead({
  title: 'Newsletter de Fonoaudiología | FONOCAROH',
  meta: [
    {
      name: 'description',
      content: 'Suscríbete a la newsletter de FONOCAROH. Recibe protocolos actualizados, casos clínicos, lanzamientos exclusivos y recursos descargables para fonoaudiólogos.'
    },
    {
      name: 'keywords',
      content: 'newsletter fonoaudiologia, protocolos fonoaudiologia, casos clinicos fonoaudiologia, recursos fonoaudiologia'
    },
    // Open Graph
    { property: 'og:title', content: 'Newsletter de Fonoaudiología | FONOCAROH' },
    { property: 'og:description', content: 'Recibe contenido exclusivo, protocolos actualizados y casos clínicos reales directamente en tu correo.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fonocaroh.com/newsletter' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Newsletter de Fonoaudiología | FONOCAROH' },
    { name: 'twitter:description', content: 'Suscríbete y recibe contenido exclusivo para fonoaudiólogos.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/newsletter' }
  ]
})

// Form data
const formData = ref({
  name: '',
  email: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const errorMessage = ref('')

// FAQ state
const activeFaq = ref(null)

const faqs = [
  {
    question: '¿Con qué frecuencia recibiré correos?',
    answer: 'Enviamos contenido 1-2 veces por semana. Nunca spam, solo información valiosa que puedes aplicar inmediatamente.'
  },
  {
    question: '¿Puedo cancelar mi suscripción en cualquier momento?',
    answer: 'Por supuesto. Cada correo incluye un enlace para cancelar la suscripción. Puedes hacerlo con un solo clic.'
  },
  {
    question: '¿Es realmente gratis?',
    answer: 'Sí, 100% gratis. No hay costos ocultos ni períodos de prueba. Queremos compartir conocimiento con la comunidad.'
  },
  {
    question: '¿Qué hago con mi información personal?',
    answer: 'Tu información está protegida. Solo usamos tu correo para enviarte contenido. No compartimos ni vendemos datos a terceros.'
  },
  {
    question: '¿Recibiré acceso a descuentos exclusivos?',
    answer: 'Sí, los suscriptores tienen acceso prioritario a descuentos especiales en cursos y aplicaciones.'
  }
]

const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const handleSubmit = async () => {
  isSubmitting.value = true
  showError.value = false
  showSuccess.value = false

  try {
    // Validación básica
    if (!formData.value.name || formData.value.name.trim().length < 2) {
      throw new Error('Por favor ingresa tu nombre completo')
    }

    if (!formData.value.email || !formData.value.email.includes('@')) {
      throw new Error('Por favor ingresa un correo válido')
    }

    // URL de la API en Vercel (misma que EmailCapturePopup)
    const API_URL = 'https://fonocaroh-backend-vbpk.vercel.app'

    // Enviar datos al servidor para guardarlo en Google Sheets
    const response = await fetch(`${API_URL}/api/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: formData.value.name.trim(),
        email: formData.value.email.trim()
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Error al enviar suscripción')
    }

    console.log('Suscripción exitosa:', { name: formData.value.name, email: formData.value.email })

    // Mostrar éxito
    showSuccess.value = true
    formData.value = { name: '', email: '' }
  } catch (error) {
    showError.value = true
    errorMessage.value = error.message || 'Hubo un error al procesar tu suscripción. Por favor intenta de nuevo.'
    console.error('Error al enviar suscripción:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Container */
.container-custom {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.newsletter-landing {
  min-height: 100vh;
  background: white;
}

/* Hero Section */
.hero-section {
  padding: 8rem 0 6rem;
  background: linear-gradient(135deg, #78118B 0%, #5a0d6a 100%);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(245, 30, 124, 0.2), transparent 60%);
  pointer-events: none;
}

.hero-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.newsletter-icon {
  width: 5rem;
  height: 5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
}

.newsletter-icon svg {
  width: 2.5rem;
  height: 2.5rem;
  color: white;
  stroke-width: 2;
}

.hero-title {
  font-size: 3rem;
  font-weight: 900;
  font-family: 'Montserrat', sans-serif;
  color: white;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.gradient-text {
  background: linear-gradient(to right, #F51E7C, #ff9dd4);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.7;
  margin-bottom: 3rem;
}

/* Subscription Form */
.subscription-form-container {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  margin-bottom: 3rem;
}

.subscription-form {
  margin-bottom: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-input {
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #78118B;
  box-shadow: 0 0 0 3px rgba(120, 17, 139, 0.1);
}

.btn-submit {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.125rem 2rem;
  background: linear-gradient(135deg, #78118B, #5a0d6a);
  color: white;
  font-weight: 700;
  font-size: 1.125rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(120, 17, 139, 0.3);
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(120, 17, 139, 0.4);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-arrow {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2.5;
}

.success-message {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #dcfce7;
  border: 2px solid #86efac;
  border-radius: 12px;
  color: #166534;
  margin-top: 1.5rem;
}

.success-icon {
  width: 1.5rem;
  height: 1.5rem;
  stroke-width: 2.5;
  flex-shrink: 0;
}

.error-message {
  padding: 1rem 1.5rem;
  background: #fee2e2;
  border: 2px solid #fca5a5;
  border-radius: 12px;
  color: #991b1b;
  margin-top: 1.5rem;
}

.privacy-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #64748b;
  margin-top: 1rem;
}

.lock-icon {
  width: 1rem;
  height: 1rem;
  stroke-width: 2;
}

/* Trust Indicators */
.trust-indicators {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
}

.trust-icon {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2;
}

.trust-divider {
  width: 1px;
  height: 2rem;
  background: rgba(255, 255, 255, 0.3);
}

/* Benefits Section */
.benefits-section {
  padding: 6rem 0;
  background: #f8fafc;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 900;
  font-family: 'Montserrat', sans-serif;
  color: #1e293b;
  margin-bottom: 1rem;
}

.section-description {
  font-size: 1.125rem;
  color: #64748b;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.benefit-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.benefit-card:hover {
  border-color: #78118B;
  box-shadow: 0 10px 40px rgba(120, 17, 139, 0.1);
  transform: translateY(-4px);
}

.benefit-icon {
  width: 3.5rem;
  height: 3.5rem;
  background: linear-gradient(135deg, rgba(120, 17, 139, 0.1), rgba(245, 30, 124, 0.1));
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.benefit-icon svg {
  width: 1.75rem;
  height: 1.75rem;
  color: #78118B;
  stroke-width: 2;
}

.benefit-title {
  font-size: 1.25rem;
  font-weight: 800;
  font-family: 'Montserrat', sans-serif;
  color: #1e293b;
  margin-bottom: 0.75rem;
}

.benefit-description {
  font-size: 1rem;
  color: #64748b;
  line-height: 1.6;
}

/* Social Proof Section */
.social-proof-section {
  padding: 6rem 0;
  background: white;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.testimonial-card {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 16px;
  border: 2px solid #e2e8f0;
}

.testimonial-rating {
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1rem;
}

.star-icon {
  width: 1.25rem;
  height: 1.25rem;
  color: #fbbf24;
}

.testimonial-text {
  font-size: 1rem;
  color: #475569;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-style: italic;
}

.author-name {
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.author-role {
  font-size: 0.875rem;
  color: #64748b;
}

/* FAQ Section */
.faq-section {
  padding: 6rem 0;
  background: #f8fafc;
}

.faq-container {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: white;
  border-radius: 12px;
  margin-bottom: 1rem;
  border: 2px solid #e2e8f0;
  overflow: hidden;
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 1.125rem;
  font-weight: 700;
  color: #1e293b;
  transition: all 0.3s ease;
}

.faq-question:hover {
  color: #78118B;
}

.faq-icon {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2.5;
  color: #78118B;
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.faq-icon.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-answer.active {
  max-height: 500px;
}

.faq-answer p {
  padding: 0 1.5rem 1.5rem;
  color: #64748b;
  line-height: 1.6;
}

/* Final CTA */
.final-cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #78118B 0%, #5a0d6a 100%);
  position: relative;
  overflow: hidden;
}

.final-cta-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 30% 50%, rgba(245, 30, 124, 0.2), transparent 60%);
  pointer-events: none;
}

.final-cta-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.final-cta-title {
  font-size: 2.5rem;
  font-weight: 900;
  font-family: 'Montserrat', sans-serif;
  color: white;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.final-cta-description {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.btn-final-cta {
  display: inline-flex;
  align-items: center;
  padding: 1.125rem 2.5rem;
  background: white;
  color: #78118B;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.125rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.btn-final-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .container-custom {
    padding: 0 1rem;
  }

  .hero-section {
    padding: 6rem 0 4rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .subscription-form-container {
    padding: 1.5rem;
  }

  .trust-indicators {
    flex-direction: column;
    gap: 1rem;
  }

  .trust-divider {
    display: none;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .benefits-grid,
  .testimonials-grid {
    grid-template-columns: 1fr;
  }

  .final-cta-title {
    font-size: 1.75rem;
  }
}
</style>
