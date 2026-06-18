<script setup lang="ts">
import { Motion } from 'motion-v'
import { technicalServices } from '@/data/servicesPage'
import { siteImages } from '@/data/images'

const techImage = siteImages.gallery.barber
const transition = { duration: 0.5, ease: 'easeInOut' as const }
</script>

<template>
  <section class="tech section">
    <div class="container tech__grid">
      <Motion
        class="tech__image-wrap"
        :initial="{ opacity: 0, scale: 0.96 }"
        :whileInView="{ opacity: 1, scale: 1 }"
        :inViewOptions="{ once: true, amount: 0.25 }"
        :transition="{ duration: 0.6, ease: 'easeInOut' }"
      >
        <img
          :src="techImage"
          alt="Barbero aplicando tratamiento técnico a un cliente"
          class="tech__image"
          loading="lazy"
        />
        <span class="tech__frame" aria-hidden="true" />
      </Motion>

      <div class="tech__content">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :inViewOptions="{ once: true }"
          :transition="transition"
        >
          <h2 class="tech__title">
            <span class="tech__icon" aria-hidden="true">⚗</span>
            Tratamientos Técnicos
          </h2>
          <p class="tech__intro">
            Llevamos tu estilo al siguiente nivel. Coloración profesional, texturizado y
            tratamientos de salud capilar ejecutados por especialistas formados en las últimas
            tendencias masculinas.
          </p>
        </Motion>

        <ul class="tech__list">
          <Motion
            v-for="(item, index) in technicalServices"
            :key="item.id"
            as="li"
            class="tech__item"
            :initial="{ opacity: 0, x: -16 }"
            :whileInView="{ opacity: 1, x: 0 }"
            :inViewOptions="{ once: true }"
            :transition="{ ...transition, delay: index * 0.1 }"
            :whileHover="{ x: 6 }"
          >
            <div class="tech__item-head">
              <h4 class="tech__item-name">{{ item.name }}</h4>
              <span class="tech__item-price">{{ item.priceLabel }}</span>
            </div>
            <p class="tech__item-desc">{{ item.description }}</p>
          </Motion>
        </ul>

        <Motion
          :initial="{ opacity: 0 }"
          :whileInView="{ opacity: 1 }"
          :inViewOptions="{ once: true }"
          :transition="{ ...transition, delay: 0.35 }"
        >
          <RouterLink to="/reserva" class="btn btn--ghost tech__cta">
            Consultar disponibilidad
          </RouterLink>
        </Motion>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tech {
  background: var(--surface-container-lowest, #0c0f0f);
  border-block: 1px solid rgba(77, 70, 53, 0.35);
}

.tech__grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.tech__image-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(77, 70, 53, 0.35);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.tech__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.15) brightness(0.88);
  opacity: 0.85;
  transition:
    filter 0.7s ease-in-out,
    opacity 0.7s ease-in-out;
}

.tech__image-wrap:hover .tech__image {
  filter: grayscale(0%) contrast(1.05) brightness(1);
  opacity: 1;
}

.tech__frame {
  position: absolute;
  inset: 1rem;
  border: 2px solid rgba(212, 175, 55, 0.25);
  border-radius: var(--radius);
  pointer-events: none;
}

.tech__content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tech__title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary-container);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.tech__icon {
  font-size: 2rem;
}

.tech__intro {
  color: var(--on-surface-variant);
  line-height: 1.6;
}

.tech__list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tech__item {
  padding-left: 1rem;
  border-left: 2px solid var(--outline-variant);
  transition: border-color var(--transition-premium);
}

.tech__item:hover {
  border-left-color: var(--primary-container);
}

.tech__item-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.tech__item-name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--on-surface);
}

.tech__item-price {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--primary-container);
  background: rgba(212, 175, 55, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.tech__item-desc {
  font-size: 0.875rem;
  color: var(--on-surface-variant);
  line-height: 1.5;
}

.tech__cta {
  align-self: flex-start;
}

@media (min-width: 1024px) {
  .tech__grid {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }

  .tech__image-wrap {
    order: 2;
  }

  .tech__content {
    order: 1;
  }
}

@media (max-width: 1023px) {
  .tech__image-wrap {
    order: 1;
  }

  .tech__content {
    order: 2;
  }
}
</style>
