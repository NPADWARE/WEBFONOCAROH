<template>
  <div class="legal-disclaimer" :class="disclaimerClass">
    <!-- Disclaimer para Claims de Salud -->
    <div v-if="type === 'medical'" class="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
      <div class="flex items-start gap-3">
        <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <p class="font-semibold mb-1">Aviso Importante sobre Resultados</p>
          <p class="text-xs leading-relaxed">
            Los resultados terapéuticos pueden variar significativamente entre pacientes. La información presentada
            tiene fines educativos y no constituye asesoramiento médico específico. Siempre consulte con un
            profesional de la salud calificado para casos individuales.
          </p>
        </div>
      </div>
    </div>

    <!-- Disclaimer para Testimonio -->
    <div v-else-if="type === 'testimonial'" class="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-gray-600">
      <p>
        <strong>Nota:</strong> Los testimonios reflejan experiencias individuales de formación.
        Los resultados profesionales dependen de múltiples factores incluyendo experiencia previa,
        contexto laboral y aplicación práctica de conocimientos.
      </p>
    </div>

    <!-- Disclaimer para Estadísticas -->
    <div v-else-if="type === 'statistics'" class="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
      <p>
        <strong>Fuente de Datos:</strong> Las estadísticas presentadas provienen de estudios sectoriales
        y encuestas internas. Los datos del mercado laboral pueden variar según región y especialización.
      </p>
    </div>

    <!-- Disclaimer para Ofertas -->
    <div v-else-if="type === 'offer'" class="bg-orange-50 border border-orange-200 rounded-lg p-3 text-xs text-orange-800">
      <p>
        <strong>Términos de Oferta:</strong> Promociones sujetas a disponibilidad y términos específicos.
        Consulte condiciones completas antes de la compra. Derecho a retracto según legislación vigente.
      </p>
    </div>

    <!-- Disclaimer General Legal -->
    <div v-else-if="type === 'legal'" class="bg-gray-100 border border-gray-300 rounded-lg p-4 text-xs text-gray-700">
      <div class="space-y-2">
        <p><strong>Aviso Legal:</strong></p>
        <ul class="list-disc ml-4 space-y-1">
          <li>Los contenidos tienen fines educativos profesionales</li>
          <li>No constituyen asesoramiento médico individual</li>
          <li>Resultados de formación pueden variar entre estudiantes</li>
          <li>Cumplimiento con normativas profesionales de Chile</li>
          <li>Protección datos personales según Ley 19.628</li>
        </ul>
      </div>
    </div>

    <!-- Disclaimer para Competencia -->
    <div v-else-if="type === 'comparison'" class="bg-purple-50 border border-purple-200 rounded-lg p-3 text-xs text-purple-700">
      <p>
        <strong>Comparaciones:</strong> La información sobre otros proveedores es de dominio público.
        Recomendamos verificar directamente con cada institución sus ofertas actuales y condiciones específicas.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type: 'medical' | 'testimonial' | 'statistics' | 'offer' | 'legal' | 'comparison'
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const disclaimerClass = computed(() => {
  return {
    'text-xs': props.size === 'sm',
    'text-sm': props.size === 'md',
    'text-base': props.size === 'lg'
  }
})
</script>

<style scoped>
.legal-disclaimer {
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .legal-disclaimer {
    font-size: 0.75rem;
  }
}
</style>