<script setup lang="ts">
import { Motion } from 'motion-v'
import { siteImages } from '@/data/images'

const aboutImage = siteImages.about

const transition = { duration: 0.6, ease: 'easeInOut' as const }
</script>

<template>
  <section id="nosotros" class="about section">
    <div class="about__grid container">
      <Motion
        class="about__text"
        :initial="{ opacity: 0, x: -40 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.25 }"
        :transition="transition"
      >
        <p class="about__eyebrow">Nuestra filosofía</p>
        <h2 class="about__title">El Estándar de la Excelencia Urbana</h2>
        <p class="about__paragraph">
          En Black Crown Barber fusionamos la precisión clásica del barbero con la actitud
          contemporánea de la calle. Cada visita es un ritual de confianza, técnica y detalle.
        </p>
        <p class="about__paragraph">
          Nuestro espacio está diseñado como un refugio masculino: superficies mate, luz cálida
          y un equipo que entiende que tu imagen es tu carta de presentación.
        </p>
        <Motion
          as="a"
          href="/galeria"
          class="about__link"
          :whileHover="{ x: 6 }"
          :transition="{ duration: 0.3 }"
        >
          Conoce a nuestros maestros
          <span aria-hidden="true">→</span>
        </Motion>
      </Motion>

      <Motion
        class="about__media"
        :initial="{ opacity: 0, x: 40 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.25 }"
        :transition="{ ...transition, delay: 0.12 }"
      >
        <img
          :src="aboutImage"
          alt="Fachada nocturna de Black Crown Barber con iluminación dorada"
          loading="lazy"
          width="560"
          height="420"
        />
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--surface);
}

.about__grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.about__eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
  margin-bottom: 0.75rem;
}

.about__title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  color: var(--primary-container);
  margin-bottom: 1.25rem;
  line-height: 1.25;
}

.about__paragraph {
  color: var(--on-surface-variant);
  margin-bottom: 1rem;
  max-width: 34rem;
}

.about__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
}

.about__media {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--outline-variant);
}

.about__media img {
  width: 100%;
  height: 100%;
  min-height: 280px;
  object-fit: cover;
}

@media (min-width: 900px) {
  .about__grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}
</style>
