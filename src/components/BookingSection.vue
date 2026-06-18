<script setup lang="ts">
import { Motion } from 'motion-v'
import { shopInfo } from '@/data/booking'

const contactItems = [
  { icon: '◎', label: 'Dirección', value: `${shopInfo.address}, ${shopInfo.city}` },
  { icon: '☎', label: 'Teléfono', value: '+52 55 1234 5678' },
  { icon: '◷', label: 'Horario', value: shopInfo.hoursWeek },
]
</script>

<template>
  <section id="reserva" class="booking-teaser section">
    <div class="booking-teaser__grid container">
      <Motion
        class="booking-teaser__content"
        :initial="{ opacity: 0, x: -32 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.2 }"
        :transition="{ duration: 0.55, ease: 'easeInOut' }"
      >
        <h2 class="booking-teaser__title">Reserva tu Trono</h2>
        <p class="booking-teaser__lead">
          Elige tu experiencia premium, día y hora. Nosotros nos encargamos del resto.
        </p>
        <ul class="booking-teaser__contacts">
          <li v-for="item in contactItems" :key="item.label" class="booking-teaser__contact">
            <span class="booking-teaser__contact-icon" aria-hidden="true">{{ item.icon }}</span>
            <div>
              <span class="booking-teaser__contact-label">{{ item.label }}</span>
              <span class="booking-teaser__contact-value">{{ item.value }}</span>
            </div>
          </li>
        </ul>
      </Motion>

      <Motion
        class="booking-teaser__cta-wrap"
        :initial="{ opacity: 0, x: 32 }"
        :whileInView="{ opacity: 1, x: 0 }"
        :inViewOptions="{ once: true, amount: 0.2 }"
        :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.1 }"
      >
        <Motion
          as="a"
          href="/reserva"
          class="btn btn--primary booking-teaser__btn"
          :whileHover="{ scale: 1.04 }"
          :whilePress="{ scale: 0.97 }"
        >
          Reservar Cita
        </Motion>
        <p class="booking-teaser__note">Pago en el local tras el servicio.</p>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.booking-teaser {
  background: var(--surface-container);
}

.booking-teaser__grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.booking-teaser__title {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 2rem);
  font-weight: 700;
  color: var(--primary-container);
  margin-bottom: 1rem;
}

.booking-teaser__lead {
  color: var(--on-surface-variant);
  max-width: 28rem;
  margin-bottom: 2rem;
}

.booking-teaser__contacts {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.booking-teaser__contact {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.booking-teaser__contact-icon {
  color: var(--primary-container);
  font-size: 1.125rem;
}

.booking-teaser__contact-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--outline);
  margin-bottom: 0.25rem;
}

.booking-teaser__contact-value {
  color: var(--on-surface);
  font-size: 0.9375rem;
}

.booking-teaser__cta-wrap {
  text-align: center;
  padding: 2rem;
  background: var(--surface-container-high);
  border: 1px solid var(--outline-variant);
  border-radius: var(--radius-lg);
}

.booking-teaser__btn {
  width: 100%;
  max-width: 280px;
  padding: 1rem 2rem;
}

.booking-teaser__note {
  margin-top: 1rem;
  font-size: 0.8125rem;
  color: var(--on-surface-variant);
}

@media (min-width: 900px) {
  .booking-teaser__grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}
</style>
