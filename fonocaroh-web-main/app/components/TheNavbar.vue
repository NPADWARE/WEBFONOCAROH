<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="container">
      <!-- Logo FON•CAROH con gradiente -->
      <NuxtLink to="/" class="brand group">
        <img src="/img/logos/fonocaroh.jpg" alt="FONOCAROH Logo" class="brand-logo">

        <div class="brand-content">
          <span class="brand-text">
            FONOCAROH
          </span>
          <span class="brand-subtitle">Neurorehabilitación</span>
        </div>
        <!-- Efecto de brillo en hover -->
        <div class="brand-glow"></div>
      </NuxtLink>

      <!-- Toggle para móvil -->
      <button 
        class="mobile-toggle"
        @click="toggleMobileMenu"
        :class="{ 'active': isMobileMenuOpen }"
        aria-label="Abrir o cerrar menú"
        :aria-expanded="isMobileMenuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <!-- Enlaces de navegación -->
      <div class="nav-links" :class="{ 'mobile-open': isMobileMenuOpen }">
        <NuxtLink to="/courses" class="nav-link" @click="closeMobileMenu">
          <svg class="nav-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
          <span class="nav-text">Cursos</span>
          <div class="nav-indicator"></div>
        </NuxtLink>

        <NuxtLink to="/apps" class="nav-link" @click="closeMobileMenu">
          <svg class="nav-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
          </svg>
          <span class="nav-text">Aplicaciones</span>
          <div class="nav-indicator"></div>
        </NuxtLink>

        <NuxtLink to="/blog" class="nav-link" @click="closeMobileMenu">
          <svg class="nav-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
          </svg>
          <span class="nav-text">Blog</span>
          <div class="nav-indicator"></div>
        </NuxtLink>

        <NuxtLink to="/about" class="nav-link" @click="closeMobileMenu">
          <svg class="nav-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <span class="nav-text">Nosotros</span>
          <div class="nav-indicator"></div>
        </NuxtLink>

        <NuxtLink to="/contact" class="nav-link" @click="closeMobileMenu">
          <svg class="nav-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
          </svg>
          <span class="nav-text">Contacto</span>
          <div class="nav-indicator"></div>
        </NuxtLink>

        <!-- CTA Button -->
        <NuxtLink :to="isCataloguePage ? '/contact' : '/courses'" class="nav-cta" @click="closeMobileMenu">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
          </svg>
          <span>{{ isCataloguePage ? 'Orientación' : 'Ver Cursos' }}</span>
        </NuxtLink>

        <!-- Cart Button (oculto: sin metodo de pago funcional) -->
        <button v-if="false" class="cart-btn" @click="$emit('open-cart'); closeMobileMenu()" aria-label="Ver carrito">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
          </svg>
          <span v-if="itemCount > 0" class="cart-badge">{{ itemCount }}</span>
        </button>

        <!-- User Menu -->
        <div v-if="authReady" class="user-menu-container">
          <!-- Not authenticated -->
          <NuxtLink v-if="!isAuthenticated" to="/auth/login" class="user-btn" aria-label="Iniciar sesion" @click="closeMobileMenu">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </NuxtLink>

          <!-- Authenticated -->
          <div v-else class="user-dropdown-wrapper">
            <button class="user-btn user-btn-active" @click="toggleUserMenu" aria-label="Menu de usuario">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </button>
            <div v-if="isUserMenuOpen" class="user-dropdown">
              <div class="user-dropdown-header">
                <p class="font-semibold text-gray-900 text-sm truncate">{{ userProfile?.name || 'Usuario' }}</p>
                <p class="text-xs text-gray-500 truncate">{{ currentUser?.email }}</p>
              </div>
              <NuxtLink to="/cuenta/perfil" class="user-dropdown-item" @click="closeUserMenu">Mi Perfil</NuxtLink>
              <NuxtLink to="/cuenta/pedidos" class="user-dropdown-item" @click="closeUserMenu">Mis Pedidos</NuxtLink>
              <button class="user-dropdown-item user-dropdown-logout" @click="handleLogout">Cerrar Sesion</button>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Background overlay para móvil -->
    <div 
      class="mobile-overlay" 
      :class="{ 'active': isMobileMenuOpen }"
      @click="closeMobileMenu"
    ></div>
  </nav>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'

defineEmits(['open-cart'])
const route = useRoute()
const isCataloguePage = computed(() => route.path === '/courses' || route.path === '/courses/')

const { itemCount } = useCart()
const { isAuthenticated, authReady, currentUser, userProfile, logout, initAuth } = useAuth()

// Estados reactivos
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const isUserMenuOpen = ref(false)

const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value
}

const closeUserMenu = () => {
  isUserMenuOpen.value = false
  closeMobileMenu()
}

const handleLogout = async () => {
  closeUserMenu()
  await logout()
  navigateTo('/')
}

// Close dropdown when clicking outside
const handleClickOutside = (e) => {
  if (isUserMenuOpen.value && !e.target.closest('.user-dropdown-wrapper')) {
    isUserMenuOpen.value = false
  }
}

// Función para detectar scroll
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

// Función para toggle del menú móvil
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  // Prevenir scroll del body cuando el menú está abierto
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// Función para cerrar menú móvil
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

// Lifecycle hooks
onMounted(() => {
  initAuth()
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('click', handleClickOutside)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu()
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('click', handleClickOutside)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Navbar principal B2B */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: white;
  border-bottom: 1px solid #e2e8f0;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 1rem 0;
}

.navbar.scrolled {
  background: white;
  box-shadow: 0 1px 3px rgba(15,76,129,0.08);
  padding: 0.75rem 0;
  border-bottom: 1px solid #cbd5e1;
}

.navbar.scrolled .brand-logo {
  height: 2.5rem;
}

.navbar.scrolled .brand-text {
  font-size: 1.5rem;
}

.navbar.scrolled .brand-subtitle {
  font-size: 0.7rem;
}

/* Contenedor principal */
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Marca/Logo */
.brand {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  overflow: hidden;
  border-radius: 16px;
  padding: 0.5rem 1rem;
  transition: all 0.3s ease;
}

.brand-logo {
  height: 3rem;
  width: auto;
  transition: all 0.3s ease;
  border-radius: 8px;
  filter: drop-shadow(0 2px 8px rgba(236, 72, 153, 0.2));
  flex-shrink: 0;
}

.brand-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.brand-text {
  font-size: 1.75rem;
  font-weight: 900;
  background: linear-gradient(135deg, #ec4899, #a855f7);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.02em;
  line-height: 1;
  margin: 0;
  transition: font-size 0.3s ease;
}


.brand-subtitle {
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: -0.25rem;
  transition: all 0.3s ease;
}

.brand-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(168, 85, 247, 0.1));
  border-radius: 16px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.brand:hover .brand-glow {
  opacity: 1;
}

.brand:hover .brand-subtitle {
  color: #ec4899;
}

.brand:hover .brand-logo {
  transform: scale(1.05);
  filter: drop-shadow(0 4px 12px rgba(236, 72, 153, 0.3));
}

/* Toggle para móvil */
.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 2rem;
  height: 2rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
}

.mobile-toggle span {
  width: 2rem;
  height: 0.25rem;
  background: #0f4c81;
  border-radius: 0.125rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: 0.125rem;
}

.mobile-toggle.active span:first-child {
  transform: rotate(45deg);
}

.mobile-toggle.active span:nth-child(2) {
  opacity: 0;
  transform: scale(0);
}

.mobile-toggle.active span:last-child {
  transform: rotate(-45deg);
}

/* Enlaces de navegación */
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.nav-icon-svg {
  width: 1.125rem;
  height: 1.125rem;
  stroke-width: 2;
  transition: all 0.2s ease;
  color: #64748b;
}

.nav-text {
  font-size: 0.9rem;
  position: relative;
  z-index: 2;
  font-weight: 500;
}

.nav-indicator {
  position: absolute;
  bottom: 0.5rem;
  left: 0;
  width: 0;
  height: 2px;
  background: #0d9488;
  border-radius: 1px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-link:hover {
  color: #0f4c81;
  background: transparent;
  transform: translateY(0);
}

.nav-link:hover .nav-icon-svg {
  color: #0d9488;
  transform: translateY(-1px);
}

.nav-link:hover .nav-indicator {
  width: 100%;
}

.nav-link.router-link-active {
  color: #0f4c81;
  background: transparent;
}

.nav-link.router-link-active .nav-icon-svg {
  color: #0d9488;
}

.nav-link.router-link-active .nav-indicator {
  width: 100%;
}

/* CTA Button */
.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: linear-gradient(135deg, #ec4899, #a855f7);
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.nav-cta:hover {
  background: linear-gradient(135deg, #db2777, #9333ea);
  box-shadow: 0 4px 14px rgba(236, 72, 153, 0.4);
  transform: translateY(-1px);
}

/* Cart Button */
.cart-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  color: #4b5563;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.cart-btn:hover {
  background: #f9fafb;
  border-color: #a855f7;
  color: #9333ea;
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 1.25rem;
  height: 1.25rem;
  background: linear-gradient(135deg, #ec4899, #a855f7);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

/* User Menu */
.user-menu-container {
  display: flex;
  align-items: center;
  margin-left: 0.5rem;
}

.user-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background: transparent;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.user-btn:hover {
  background: #f9fafb;
  border-color: #a855f7;
  color: #9333ea;
}

.user-btn-active {
  border-color: #a855f7;
  color: #9333ea;
  background: #faf5ff;
}

.user-dropdown-wrapper {
  position: relative;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  width: 220px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  z-index: 1100;
  overflow: hidden;
}

.user-dropdown-header {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e2e8f0;
  background: #faf5ff;
}

.user-dropdown-item {
  display: block;
  width: 100%;
  padding: 0.625rem 1rem;
  text-align: left;
  font-size: 0.875rem;
  color: #4b5563;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  transition: background 0.15s ease;
}

.user-dropdown-item:hover {
  background: #f3f4f6;
  color: #111827;
}

.user-dropdown-logout {
  color: #dc2626;
  border-top: 1px solid #e2e8f0;
}

.user-dropdown-logout:hover {
  background: #fef2f2;
  color: #dc2626;
}

/* Overlay para móvil */
.mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 999;
}

.mobile-overlay.active {
  opacity: 1;
  visibility: visible;
}

/* Animaciones */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.1);
  }
}

/* Responsive Design */
@media (max-width: 1100px) {
  .container {
    padding: 0 1rem;
  }

  .mobile-toggle {
    display: flex;
  }

  /* Ajustar logo y marca en móvil */
  .brand {
    gap: 0.5rem;
  }

  .brand-logo {
    height: 2.5rem;
  }

  .brand-text {
    font-size: 1.5rem;
  }

  .brand-subtitle {
    font-size: 0.65rem;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 300px;
    height: 100vh;
    background: white;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    gap: 0;
    padding: 6rem 2rem 2rem;
    transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 1000;
    box-shadow: -4px 0 20px rgba(15, 76, 129, 0.12);
    border-left: 1px solid #e2e8f0;
  }

  .nav-links.mobile-open {
    right: 0;
  }

  .nav-link {
    width: 100%;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    margin-bottom: 0.25rem;
    background: white;
    border: 1px solid #e2e8f0;
  }

  .nav-link:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
  }

  .nav-indicator {
    display: none;
  }

  .nav-cta {
    width: 100%;
    justify-content: center;
    padding: 0.875rem 1.5rem;
    margin-top: 0.5rem;
    border-radius: 8px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 0.75rem;
  }

  .nav-links {
    width: 280px;
    padding: 5rem 1.5rem 2rem;
  }

  .nav-link {
    padding: 0.875rem 1.25rem;
  }

  .brand-logo {
    height: 2.25rem;
  }

  .brand-text {
    font-size: 1.375rem;
  }

  .brand {
    gap: 0.375rem;
  }
}

/* Mejoras de accesibilidad */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Mejoras de contraste */
@media (prefers-contrast: high) {
  .navbar {
    background: rgba(255, 255, 255, 1);
    border-bottom: 2px solid #000;
  }

  .nav-link {
    color: #000;
  }

  .nav-link:hover {
    background: #f3f4f6;
    color: #000;
  }
}
</style>
