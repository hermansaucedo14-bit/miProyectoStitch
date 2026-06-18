<script setup lang="ts">
import { Motion } from 'motion-v'
import ServiceCard from './ServiceCard.vue'
import { services } from '@/data/services'
</script>

<template>
  <section id="servicios" class="services section">
    <div class="container">
      <Motion
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut' }"
      >
        <h2 class="section-title">Servicios Premium</h2>
        <p class="section-subtitle">
          Experiencias diseñadas para el hombre que exige precisión, estilo y presencia.
        </p>
      </Motion>

      <div class="services__grid">
        <ServiceCard
          v-for="(service, index) in services"
          :key="service.id"
          :service="service"
          :index="index"
        />
      </div>

      <Motion
        class="services__footer"
        :initial="{ opacity: 0 }"
        :whileInView="{ opacity: 1 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut', delay: 0.35 }"
      >
        <Motion
          as="a"
          href="/servicios"
          class="btn btn--ghost"
          :whileHover="{ scale: 1.03 }"
          :whilePress="{ scale: 0.97 }"
        >
          Ver Menú Completo
        </Motion>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.services {
  background: var(--surface-container-lowest, #0c0f0f);
}

.services__grid {
  display: grid;
  gap: var(--gutter);
  margin-top: 3rem;
}

.services__footer {
  display: flex;
  justify-content: center;
  margin-top: 2.5rem;
}

@media (min-width: 768px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
}
</style>
