<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <section class="services-cta section">
    <div class="container services-cta__inner">
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut' }"
      >
        <h2 class="services-cta__title">¿Listo para tu transformación?</h2>
        <p class="services-cta__text">
          Reserva tu trono y vive la experiencia Black Crown.
        </p>
        <Motion
          as="a"
          href="/reserva"
          class="btn btn--primary services-cta__btn"
          :whileHover="{ scale: 1.04 }"
          :whilePress="{ scale: 0.97 }"
        >
          Book Now
        </Motion>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.services-cta {
  text-align: center;
}

.services-cta__title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  color: var(--on-surface);
  margin-bottom: 0.75rem;
}

.services-cta__text {
  color: var(--on-surface-variant);
  margin-bottom: 1.5rem;
}

.services-cta__btn {
  padding: 1rem 2.5rem;
}
</style>
