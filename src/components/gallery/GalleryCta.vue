<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <section id="book" class="gallery-cta section">
    <div class="container gallery-cta__inner">
      <Motion
        class="gallery-cta__icon"
        aria-hidden="true"
        :initial="{ opacity: 0, scale: 0.8 }"
        :whileInView="{ opacity: 1, scale: 1 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut' }"
      >
        🪑
      </Motion>

      <Motion
        as="h2"
        class="gallery-cta__title"
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.08 }"
      >
        Experimenta la Diferencia
      </Motion>

      <Motion
        as="p"
        class="gallery-cta__text"
        :initial="{ opacity: 0, y: 20 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.16 }"
      >
        Reserva tu cita hoy y descubre el estándar Black Crown.
      </Motion>

      <Motion
        as="a"
        href="/reserva"
        class="btn btn--primary gallery-cta__btn"
        :initial="{ opacity: 0, y: 16 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.24 }"
        :whileHover="{ scale: 1.04, boxShadow: '0 8px 24px rgba(212, 175, 55, 0.35)' }"
        :whilePress="{ scale: 0.97 }"
      >
        Book Your Style
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.gallery-cta {
  text-align: center;
  background: var(--surface-container-lowest, #0c0f0f);
  border-top: 1px solid rgba(77, 70, 53, 0.35);
}

.gallery-cta__inner {
  max-width: 48rem;
}

.gallery-cta__icon {
  font-size: 2.25rem;
  margin-bottom: 1.25rem;
  color: var(--primary-container);
}

.gallery-cta__title {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 3rem);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  color: var(--on-surface);
  margin-bottom: 1rem;
}

.gallery-cta__text {
  font-size: 1.125rem;
  color: var(--on-surface-variant);
  margin-bottom: 2.5rem;
}

.gallery-cta__btn {
  padding: 1rem 3rem;
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.39);
}
</style>
