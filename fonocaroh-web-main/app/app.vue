<template>
  <div>
    <!-- NuxtLayout maneja los layouts automáticamente -->
    <!-- Las páginas con layout: false no tendrán navbar/footer -->
    <!-- Las páginas normales usarán el layout default (con navbar/footer) -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// Ya no necesitamos importar TheNavbar y TheFooter aquí
// Ahora están en layouts/default.vue
</script>
