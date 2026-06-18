<script setup lang="ts">
import { inject } from 'vue'
import { Motion, AnimatePresence } from 'motion-v'
import { shopInfo } from '@/data/booking'
import type { BookingContext } from '@/composables/useBooking'

const booking = inject<BookingContext>('booking')
if (!booking) throw new Error('BookingSidebar requires booking provider')

const {
  selectedService,
  formattedDateLong,
  selectedTimeLabel,
  confirmed,
  confirmBooking,
} = booking
</script>

<template>
  <aside class="booking-sidebar">
    <Motion
      class="summary-card"
      :initial="{ opacity: 0, x: 24 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.15 }"
    >
      <h3 class="summary-card__title">Resumen</h3>

      <div class="summary-card__body">
        <div class="summary-row">
          <div>
            <p class="summary-row__label">Servicio</p>
            <p class="summary-row__value">{{ selectedService?.name ?? '—' }}</p>
          </div>
          <p class="summary-row__price">${{ selectedService?.price ?? 0 }}</p>
        </div>

        <div class="summary-row summary-row--bordered">
          <div>
            <p class="summary-row__label">Fecha y Hora</p>
            <p class="summary-row__value">{{ formattedDateLong }}</p>
            <p class="summary-row__value">{{ selectedTimeLabel }}</p>
          </div>
          <span class="summary-row__icon" aria-hidden="true">📅</span>
        </div>
      </div>

      <Motion
        as="button"
        type="button"
        class="btn btn--primary summary-card__cta"
        :whileHover="{ scale: 1.02, boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)' }"
        :whilePress="{ scale: 0.98 }"
        @click="confirmBooking"
      >
        Confirmar Cita
      </Motion>

      <p class="summary-card__note">Pago en el local tras el servicio.</p>

      <AnimatePresence>
        <Motion
          v-if="confirmed"
          key="confirmed"
          class="summary-card__success"
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :exit="{ opacity: 0 }"
          role="status"
        >
          ¡Cita registrada! Te contactaremos para confirmar.
        </Motion>
      </AnimatePresence>
    </Motion>

    <Motion
      class="info-card"
      :initial="{ opacity: 0, y: 20 }"
      :whileInView="{ opacity: 1, y: 0 }"
      :inViewOptions="{ once: true }"
      :transition="{ duration: 0.5, ease: 'easeInOut', delay: 0.25 }"
    >
      <h4 class="info-card__title">Información</h4>
      <div class="info-card__item">
        <span aria-hidden="true">📍</span>
        <p>
          {{ shopInfo.address }}<br />
          {{ shopInfo.city }}
        </p>
      </div>
      <div class="info-card__item">
        <span aria-hidden="true">🕐</span>
        <p>
          {{ shopInfo.hoursWeek }}<br />
          {{ shopInfo.hoursSun }}
        </p>
      </div>
    </Motion>
  </aside>
</template>

<style scoped>
.booking-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.summary-card,
.info-card {
  padding: 1.5rem;
  background: var(--surface-container-low, #1a1c1c);
  border: 1px solid rgba(77, 70, 53, 0.35);
  border-radius: var(--radius-lg);
}

.summary-card {
  position: sticky;
  top: calc(var(--header-height) + 1.5rem);
}

.summary-card__title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--on-surface);
  padding-bottom: 1rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid rgba(77, 70, 53, 0.35);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.summary-row--bordered {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(77, 70, 53, 0.2);
}

.summary-row__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  margin-bottom: 0.35rem;
}

.summary-row__value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--on-surface);
}

.summary-row__price {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--primary-container);
}

.summary-row__icon {
  font-size: 1.25rem;
  opacity: 0.7;
}

.summary-card__body {
  margin-bottom: 1.5rem;
}

.summary-card__cta {
  width: 100%;
  padding: 1rem;
  font-weight: 700;
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
}

.summary-card__note {
  text-align: center;
  font-size: 11px;
  color: var(--on-surface-variant);
  margin-top: 1rem;
}

.summary-card__success {
  margin-top: 1rem;
  padding: 0.875rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--primary);
  border: 1px solid var(--primary-container);
  border-radius: var(--radius);
  background: rgba(212, 175, 55, 0.1);
}

.info-card__title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
  margin-bottom: 1rem;
}

.info-card__item {
  display: flex;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: var(--on-surface-variant);
  line-height: 1.5;
}

.info-card__item + .info-card__item {
  margin-top: 0.875rem;
}
</style>
