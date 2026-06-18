<script setup lang="ts">
import { Motion } from 'motion-v'

const transition = { duration: 0.55, ease: 'easeInOut' as const }
</script>

<template>
  <section class="services-hero">
    <div class="services-hero__pattern" aria-hidden="true" />
    <div class="services-hero__gradient" aria-hidden="true" />
    <div class="container services-hero__inner">
      <Motion
        class="services-hero__badge"
        :initial="{ opacity: 0, scale: 0.9 }"
        :animate="{ opacity: 1, scale: 1 }"
        :transition="{ ...transition, delay: 0.1 }"
      >
        Experiencia Premium
      </Motion>
      <Motion
        as="h1"
        class="services-hero__title"
        :initial="{ opacity: 0, y: 28 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.18 }"
      >
        Nuestros Servicios
      </Motion>
      <Motion
        as="p"
        class="services-hero__desc"
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.28 }"
      >
        Donde la tradición barbera se encuentra con el estilo contemporáneo. Cada servicio está
        diseñado para ofrecerte una experiencia de cuidado personal inigualable, ejecutada con
        precisión quirúrgica.
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.services-hero {
  position: relative;
  padding-top: calc(var(--header-height) + 3rem);
  padding-bottom: 3.5rem;
  border-bottom: 1px solid rgba(77, 70, 53, 0.35);
  overflow: hidden;
}

.services-hero__pattern {
  position: absolute;
  inset: 0;
  opacity: 0.4;
  background-image: radial-gradient(circle at 3px 3px, rgba(26, 28, 28, 0.8) 2px, transparent 0);
  background-size: 20px 20px;
}

.services-hero__gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(18, 20, 20, 0.92) 100%);
}

.services-hero__inner {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

.services-hero__badge {
  display: inline-block;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--primary-container);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary-container);
}

.services-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: var(--on-surface);
}

.services-hero__desc {
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  line-height: 1.65;
  color: var(--on-surface-variant);
  max-width: 40rem;
}
</style>
