<script setup lang="ts">
import { Motion } from 'motion-v'

const transition = { duration: 0.55, ease: 'easeInOut' as const }
</script>

<template>
  <section class="gallery-hero section">
    <div class="container gallery-hero__inner">
      <Motion
        as="h1"
        class="gallery-hero__title"
        :initial="{ opacity: 0, y: 32 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.1 }"
      >
        Galería de Estilo
      </Motion>
      <Motion
        as="p"
        class="gallery-hero__desc"
        :initial="{ opacity: 0, y: 24 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.22 }"
      >
        Una muestra de nuestra dedicación al detalle. La precisión del corte, el ambiente de
        nuestro club y las herramientas que definen el arte de Black Crown Barber.
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.gallery-hero {
  padding-top: calc(var(--header-height) + 2.5rem);
  padding-bottom: 2rem;
  text-align: center;
}

.gallery-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: var(--primary-container);
  margin-bottom: 1.25rem;
}

.gallery-hero__desc {
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  line-height: 1.65;
  color: var(--on-surface-variant);
  max-width: 40rem;
  margin-inline: auto;
}
</style>
