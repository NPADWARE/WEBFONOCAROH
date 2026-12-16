<script setup>
// Redirect permanente a /courses
definePageMeta({
  middleware: defineNuxtRouteMiddleware(() => {
    return navigateTo('/courses', { redirectCode: 301 })
  })
})

// SEO para el redirect
useSeoMeta({
  title: 'Formación en Neurorehabilitación | FONOCAROH',
  description: 'Descubre nuestros programas de formación especializada en fonoaudiología y neurorehabilitación. Cursos certificados online y presenciales.',
  robots: 'index, follow'
})

useHead({
  link: [{ rel: 'canonical', href: 'https://fonocaroh.com/courses' }]
})
</script>

<template>
  <div></div>
</template>