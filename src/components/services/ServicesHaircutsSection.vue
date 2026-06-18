<script setup lang="ts">
import { Motion } from 'motion-v'
import { haircutServices } from '@/data/servicesPage'
import ServiceMenuItem from './ServiceMenuItem.vue'
</script>

<template>
  <section class="haircuts section">
    <div class="container haircuts__grid">
      <Motion
        class="haircuts__intro"
        :initial="{ opacity: 0, x: -24 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.2 }"
        :transition="{ duration: 0.55, ease: 'easeInOut' }"
      >
        <h2 class="haircuts__title">
          <span class="haircuts__icon" aria-hidden="true">✂</span>
          Cortes y Estilo
        </h2>
        <p class="haircuts__text">
          La base de nuestra identidad. Cortes estructurados, fades impecables y un cuidado de la
          barba que redefine tu presencia. Nuestros maestros barberos utilizan técnicas clásicas
          perfeccionadas para el hombre moderno.
        </p>
        <RouterLink to="/reserva" class="btn btn--primary haircuts__cta">
          Reservar Cita
        </RouterLink>
      </Motion>

      <Motion
        class="haircuts__menu"
        :initial="{ opacity: 0, x: 24 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.15 }"
        :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.1 }"
      >
        <ServiceMenuItem
          v-for="(item, index) in haircutServices"
          :key="item.id"
          :item="item"
          :index="index"
        />
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.haircuts__grid {
  display: grid;
  gap: 2.5rem;
  align-items: start;
}

.haircuts__intro {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.haircuts__title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary-container);
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.haircuts__icon {
  font-size: 2rem;
}

.haircuts__text {
  color: var(--on-surface-variant);
  line-height: 1.6;
  max-width: 22rem;
}

.haircuts__cta {
  align-self: flex-start;
  margin-top: 0.5rem;
}

.haircuts__menu {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1.5rem;
  background: var(--surface-container-low, #1a1c1c);
  border: 1px solid rgba(77, 70, 53, 0.35);
  border-radius: var(--radius-lg);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

@media (min-width: 900px) {
  .haircuts__grid {
    grid-template-columns: 1fr 2fr;
    gap: 3rem;
  }

  .haircuts__intro {
    position: sticky;
    top: calc(var(--header-height) + 2rem);
  }

  .haircuts__menu {
    padding: 2rem 2.5rem;
  }
}
</style>
