<template>
  <div>
    <TheNavbar @open-cart="isCartOpen = true" />

    <slot />

    <TheFooter />

    <!-- CartDrawer oculto: sin metodo de pago funcional (falta MP webhook secret / credenciales Webpay) -->
    <!-- <CartDrawer :is-open="isCartOpen" @close="isCartOpen = false" /> -->
  </div>
</template>

<script setup>
import TheNavbar from '~/components/TheNavbar.vue';
import TheFooter from '~/components/TheFooter.vue';
import CartDrawer from '~/components/CartDrawer.vue';

const isCartOpen = ref(false);

// Organization structured data for all pages
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "FONOCAROH",
        "alternateName": "Fonocaroh",
        "url": "https://fonocaroh.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://fonocaroh.com/img/logo.png",
          "width": 200,
          "height": 100
        },
        "description": "FONOCAROH ofrece formación de excelencia en neurorehabilitación y fonoaudiología. Cursos especializados en fotobiomodulación, disfagia, ELA y más.",
        "founder": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista"
        },
        "areaServed": "Chile",
        "serviceType": "Formación profesional en fonoaudiología",
        "sameAs": [
          "https://www.instagram.com/fonocaroh",
          "https://www.linkedin.com/in/carolina-henriquez-fonocaroh"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "fonocaroh@gmail.com",
          "contactType": "customer service",
          "areaServed": "CL",
          "availableLanguage": "Spanish"
        }
      })
    }
  ]
})
</script>