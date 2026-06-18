<script setup lang="ts">
import { Motion } from 'motion-v'

const transition = { duration: 0.55, ease: 'easeInOut' as const }
</script>

<template>
  <header class="booking-hero">
    <Motion
      as="h1"
      class="booking-hero__title"
      :initial="{ opacity: 0, y: 28 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ ...transition, delay: 0.08 }"
    >
      Reserva tu Trono
    </Motion>
    <Motion
      as="p"
      class="booking-hero__subtitle"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ ...transition, delay: 0.18 }"
    >
      Elige tu experiencia premium. Define el día, la hora y el servicio. Nosotros nos
      encargamos del resto.
    </Motion>
  </header>
</template>

<style scoped>
.booking-hero {
  text-align: center;
  margin-bottom: 2rem;
}

.booking-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--on-surface);
  margin-bottom: 1rem;
}

.booking-hero__subtitle {
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  line-height: 1.65;
  color: var(--on-surface-variant);
  max-width: 40rem;
  margin-inline: auto;
}

@media (min-width: 768px) {
  .booking-hero {
    margin-bottom: 3rem;
  }
}
</style>
