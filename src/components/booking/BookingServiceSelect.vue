<script setup lang="ts">
import { inject } from 'vue'
import { Motion } from 'motion-v'
import type { BookingContext } from '@/composables/useBooking'

const booking = inject<BookingContext>('booking')
if (!booking) throw new Error('BookingServiceSelect requires booking provider')

const { bookingServices, selectedServiceId } = booking
const transition = { duration: 0.45, ease: 'easeInOut' as const }
</script>

<template>
  <section class="booking-step">
    <div class="booking-step__head">
      <span class="booking-step__num booking-step__num--active">1</span>
      <h2 class="booking-step__title">Selecciona tu Servicio</h2>
    </div>

    <div class="service-grid">
      <Motion
        v-for="(service, index) in bookingServices"
        :key="service.id"
        as="button"
        type="button"
        class="service-card"
        :class="{
          'service-card--selected': selectedServiceId === service.id,
          'service-card--recommended': service.recommended,
        }"
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: index * 0.07 }"
        :whileHover="{ y: -3 }"
        :whilePress="{ scale: 0.98 }"
        :layout="true"
        @click="selectedServiceId = service.id"
      >
        <span v-if="service.recommended" class="service-card__badge">Recomendado</span>
        <div class="service-card__header">
          <span class="service-card__name">{{ service.name }}</span>
          <span class="service-card__price">${{ service.price }}</span>
        </div>
        <p class="service-card__desc">{{ service.description }}</p>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.service-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.service-card {
  position: relative;
  text-align: left;
  padding: 1rem;
  background: var(--surface);
  border: 1px solid rgba(77, 70, 53, 0.5);
  border-radius: var(--radius);
  cursor: pointer;
  transition: border-color var(--transition-premium);
}

.service-card--selected {
  border-color: var(--primary-container);
  background: rgba(212, 175, 55, 0.06);
}

.service-card--selected .service-card__name {
  color: var(--primary-container);
}

.service-card__badge {
  position: absolute;
  top: -0.65rem;
  right: 1rem;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.2rem 0.5rem;
  background: var(--primary);
  color: var(--on-primary);
  border-radius: var(--radius-sm);
}

.service-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.service-card__name {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface);
}

.service-card__price {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--on-surface);
}

.service-card__desc {
  font-size: 0.875rem;
  color: var(--on-surface-variant);
  line-height: 1.45;
}
</style>
