<script setup lang="ts">
import { Motion } from 'motion-v'
import { siteImages } from '@/data/images'

const heroImage = siteImages.hero

const transition = { duration: 0.6, ease: 'easeInOut' as const }
</script>

<template>
  <section id="inicio" class="hero">
    <Motion
      class="hero__bg"
      :style="{ backgroundImage: `url(${heroImage})` }"
      :initial="{ scale: 1.08 }"
      :animate="{ scale: 1 }"
      :transition="{ duration: 1.2, ease: 'easeOut' }"
      aria-hidden="true"
    />
    <div class="hero__overlay" aria-hidden="true" />

    <div class="hero__content container">
      <Motion
        as="h1"
        class="hero__title"
        :initial="{ opacity: 0, y: 40 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.15 }"
      >
        Elegancia urbana en cada corte.
      </Motion>

      <Motion
        as="p"
        class="hero__subtitle"
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.3 }"
      >
        No es solo un corte, es tu estilo hablando por ti.
      </Motion>

      <Motion
        class="hero__actions"
        :initial="{ opacity: 0, y: 24 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: 0.45 }"
      >
        <Motion
          as="a"
          href="/reserva"
          class="btn btn--primary"
          :whileHover="{ scale: 1.04 }"
          :whilePress="{ scale: 0.96 }"
        >
          Reservar Cita
        </Motion>
        <Motion
          as="a"
          href="/servicios"
          class="btn btn--ghost"
          :whileHover="{ scale: 1.04 }"
          :whilePress="{ scale: 0.96 }"
        >
          Ver Servicios
        </Motion>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: var(--header-height);
  overflow: hidden;
}

.hero__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  will-change: transform;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(12, 15, 15, 0.55) 0%,
    rgba(12, 15, 15, 0.85) 55%,
    rgba(18, 20, 20, 0.95) 100%
  );
}

.hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding-block: 4rem;
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--on-surface);
  max-width: 18ch;
  margin-inline: auto;
}

.hero__subtitle {
  margin-top: 1.25rem;
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  color: var(--on-surface-variant);
  max-width: 32rem;
  margin-inline: auto;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-top: 2.5rem;
}
</style>
