<template>
  <div class="apps-hub">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container-custom">
        <div class="hero-content">
          <div class="badge-professional">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
            <span>Herramientas Profesionales</span>
          </div>

          <h1 class="hero-title">
            <span class="block">Aplicaciones Digitales</span>
            <span class="block gradient-text">para Fonoaudiología</span>
          </h1>

          <p class="hero-description">
            Herramientas digitales profesionales diseñadas específicamente para fonoaudiólogos. Protocolos basados en evidencia, acceso ilimitado 24/7, y soporte continuo para tu práctica clínica.
          </p>

          <div class="trust-stats">
            <div class="stat-item">
              <div class="stat-number">100%</div>
              <div class="stat-label">Basado en Evidencia</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Acceso Ilimitado</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number">+500</div>
              <div class="stat-label">Profesionales</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Apps Grid Section -->
    <section class="apps-grid-section">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="section-title">Aplicaciones Disponibles</h2>
          <p class="section-description">
            Cada herramienta está respaldada por investigación científica y validada por expertos en el área.
          </p>
        </div>

        <div class="apps-grid">
          <!-- App Card: Fotobiomodulación -->
          <div class="app-card featured">
            <div class="app-card-badge">Disponible</div>

            <div class="app-card-header">
              <div class="app-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 class="app-card-title">Aplicación de Fotobiomodulación</h3>
              <p class="app-card-description">
                Protocolos completos y calculadora de parámetros para aplicación de láser terapia en fonoaudiología. Incluye modalidades local, ILIB, transcraneal y PDT.
              </p>
            </div>

            <div class="app-features">
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>18 áreas clínicas especializadas</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Calculadora de dosis automática</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Protocolos paso a paso</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Actualizado con última evidencia</span>
              </div>
            </div>

            <div class="app-card-footer">
              <NuxtLink to="/aplicacion-fotobiomodulacion-fonoaudiologia" class="btn-primary-app">
                <span>Acceder a la Aplicación</span>
                <svg class="btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </NuxtLink>
            </div>
          </div>

          <!-- DegluApp Card -->
          <div class="app-card coming-soon">
            <div class="app-card-badge soon">Próximo Lanzamiento</div>

            <div class="app-card-header">
              <div class="app-icon disabled">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 008 10.172V5L7 4z"></path>
                </svg>
              </div>
              <h3 class="app-card-title">DegluApp</h3>
              <p class="app-card-description">
                Aplicación completa para evaluación y rehabilitación de deglución. Protocolos estandarizados, seguimiento de progreso y generación de informes clínicos.
              </p>
            </div>

            <div class="app-card-footer">
              <NuxtLink to="/newsletter" class="btn-secondary-app">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
                <span>Notificarme al lanzamiento</span>
              </NuxtLink>
            </div>
          </div>

          <!-- Sinaptya Card -->
          <div class="app-card featured">
            <div class="app-card-badge">Disponible</div>

            <div class="app-card-header">
              <div class="app-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 class="app-card-title">Sinaptya</h3>
              <p class="app-card-description">
                Plataforma e-learning especializada en fonoaudiología. Cursos interactivos, certificaciones profesionales y comunidad de aprendizaje continuo.
              </p>
            </div>

            <div class="app-features">
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Cursos certificados online</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Contenido multimedia interactivo</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Comunidad de profesionales</span>
              </div>
              <div class="feature-item">
                <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Certificación oficial</span>
              </div>
            </div>

            <div class="app-card-footer">
              <a href="https://sinaptya.com/" target="_blank" rel="noopener noreferrer" class="btn-primary-app">
                <span>Acceder a la Plataforma</span>
                <svg class="btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="benefits-section">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="section-title">¿Por qué usar nuestras aplicaciones?</h2>
        </div>

        <div class="benefits-grid">
          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Basado en Evidencia</h3>
            <p class="benefit-description">
              Todos los protocolos están respaldados por investigación científica actualizada y validados por expertos.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Ahorra Tiempo</h3>
            <p class="benefit-description">
              Cálculos automáticos y protocolos listos para usar. Más tiempo para tus pacientes, menos para cálculos.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Siempre Actualizado</h3>
            <p class="benefit-description">
              Actualizaciones constantes con nueva evidencia y protocolos. Tu inversión crece con cada actualización.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="benefit-title">Acceso Multiplataforma</h3>
            <p class="benefit-description">
              Accede desde cualquier dispositivo: computadora, tablet o smartphone. Tus herramientas siempre contigo.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container-custom">
        <div class="cta-content">
          <h2 class="cta-title">¿Listo para optimizar tu práctica clínica?</h2>
          <p class="cta-description">
            Únete a cientos de fonoaudiólogos que ya están usando nuestras aplicaciones profesionales.
          </p>
          <div class="cta-buttons">
            <NuxtLink to="/aplicacion-fotobiomodulacion-fonoaudiologia" class="btn-cta-primary">
              <span>Explorar Aplicaciones</span>
              <svg class="btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-cta-secondary">
              <span>Contactar Soporte</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO Meta Tags
useHead({
  title: 'Aplicaciones Digitales para Fonoaudiología | FONOCAROH',
  meta: [
    {
      name: 'description',
      content: 'Herramientas digitales profesionales para fonoaudiólogos. Aplicación de fotobiomodulación, evaluación de deglución y más. Basado en evidencia, acceso 24/7.'
    },
    {
      name: 'keywords',
      content: 'aplicaciones fonoaudiologia, herramientas digitales fonoaudiologia, app fotobiomodulacion, calculadora laser terapia, evaluacion deglucion digital'
    },
    // Open Graph
    { property: 'og:title', content: 'Aplicaciones Digitales para Fonoaudiología | FONOCAROH' },
    { property: 'og:description', content: 'Herramientas digitales profesionales para fonoaudiólogos. Basado en evidencia, acceso 24/7.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fonocaroh.com/apps' },
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Aplicaciones Digitales para Fonoaudiología | FONOCAROH' },
    { name: 'twitter:description', content: 'Herramientas digitales profesionales para fonoaudiólogos. Basado en evidencia.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/apps' }
  ]
})
</script>

<style scoped>
/* Container */
.container-custom {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.apps-hub {
  min-height: 100vh;
  background: linear-gradient(to bottom, #ffffff, #f8fafc);
}

/* Hero Section */
.hero-section {
  padding: 8rem 0 4rem;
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
  background: radial-gradient(circle at 30% 50%, rgba(245, 30, 124, 0.2), transparent 50%);
  pointer-events: none;
}

.hero-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.badge-professional {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 2rem;
}

.hero-title {
  font-size: 3.5rem;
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
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.7;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.trust-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  margin-top: 3rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: 900;
  color: #F51E7C;
  font-family: 'Montserrat', sans-serif;
}

.stat-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 0.25rem;
}

.stat-divider {
  width: 1px;
  height: 3rem;
  background: rgba(255, 255, 255, 0.2);
}

/* Apps Grid Section */
.apps-grid-section {
  padding: 6rem 0;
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
  max-width: 600px;
  margin: 0 auto;
}

.apps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

/* App Card */
.app-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
}

.app-card.featured {
  border-color: #78118B;
  box-shadow: 0 10px 40px rgba(120, 17, 139, 0.15);
}

.app-card.coming-soon {
  opacity: 0.8;
}

.app-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.app-card-badge {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: linear-gradient(135deg, #78118B, #5a0d6a);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.375rem 0.75rem;
  border-radius: 100px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.app-card-badge.soon {
  background: linear-gradient(135deg, #64748b, #475569);
}

.app-card-header {
  margin-bottom: 2rem;
}

.app-icon {
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #78118B, #5a0d6a);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 20px rgba(120, 17, 139, 0.3);
}

.app-icon svg {
  width: 2rem;
  height: 2rem;
  color: white;
  stroke-width: 2.5;
}

.app-icon.disabled {
  background: linear-gradient(135deg, #94a3b8, #64748b);
  box-shadow: 0 4px 20px rgba(100, 116, 139, 0.2);
}

.app-card-title {
  font-size: 1.5rem;
  font-weight: 800;
  font-family: 'Montserrat', sans-serif;
  color: #1e293b;
  margin-bottom: 0.75rem;
}

.app-card-description {
  font-size: 1rem;
  color: #64748b;
  line-height: 1.6;
}

/* App Features */
.app-features {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9rem;
  color: #475569;
}

.feature-icon {
  width: 1.25rem;
  height: 1.25rem;
  color: #78118B;
  stroke-width: 2.5;
  flex-shrink: 0;
}

/* App Card Footer */
.app-card-footer {
  margin-top: auto;
}

.btn-primary-app {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #78118B, #5a0d6a);
  color: white;
  text-decoration: none;
  font-weight: 700;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(120, 17, 139, 0.3);
}

.btn-primary-app:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(120, 17, 139, 0.4);
}

.btn-secondary-app {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 2rem;
  background: #f1f5f9;
  color: #475569;
  text-decoration: none;
  font-weight: 700;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 2px solid #e2e8f0;
}

.btn-secondary-app:hover {
  background: #e2e8f0;
  border-color: #cbd5e1;
}

.btn-arrow {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2.5;
}

/* Benefits Section */
.benefits-section {
  padding: 6rem 0;
  background: white;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.benefit-card {
  text-align: center;
  padding: 2rem;
}

.benefit-icon {
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, rgba(120, 17, 139, 0.1), rgba(245, 30, 124, 0.1));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}

.benefit-icon svg {
  width: 2rem;
  height: 2rem;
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

/* CTA Section */
.cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #78118B 0%, #5a0d6a 100%);
  position: relative;
  overflow: hidden;
}

.cta-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 70% 50%, rgba(245, 30, 124, 0.2), transparent 50%);
  pointer-events: none;
}

.cta-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 900;
  font-family: 'Montserrat', sans-serif;
  color: white;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.cta-description {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: white;
  color: #78118B;
  text-decoration: none;
  font-weight: 700;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.btn-cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}

.btn-cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  text-decoration: none;
  font-weight: 700;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.btn-cta-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Responsive */
@media (max-width: 768px) {
  .container-custom {
    padding: 0 1rem;
  }

  .hero-section {
    padding: 6rem 0 3rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 1rem;
  }

  .trust-stats {
    flex-direction: column;
    gap: 1.5rem;
  }

  .stat-divider {
    display: none;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .apps-grid {
    grid-template-columns: 1fr;
  }

  .cta-title {
    font-size: 1.75rem;
  }

  .cta-buttons {
    flex-direction: column;
  }

  .btn-cta-primary,
  .btn-cta-secondary {
    width: 100%;
    justify-content: center;
  }
}
</style>
