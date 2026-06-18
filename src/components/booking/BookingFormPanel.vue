<script setup lang="ts">
import { Motion } from 'motion-v'
import { siteImages } from '@/data/images'
import BookingServiceSelect from './BookingServiceSelect.vue'
import BookingDateTime from './BookingDateTime.vue'
import BookingCustomerForm from './BookingCustomerForm.vue'

const bgImage = siteImages.gallery.interior
</script>

<template>
  <Motion
    class="booking-panel"
    :initial="{ opacity: 0, y: 24 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.55, ease: 'easeInOut', delay: 0.1 }"
  >
    <div
      class="booking-panel__bg"
      :style="{ backgroundImage: `url(${bgImage})` }"
      aria-hidden="true"
    />
    <form class="booking-panel__form" @submit.prevent>
      <BookingServiceSelect />
      <BookingDateTime />
      <BookingCustomerForm />
    </form>
  </Motion>
</template>

<style scoped>
.booking-panel {
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
  background: var(--surface-container);
  border: 1px solid rgba(77, 70, 53, 0.35);
  border-radius: var(--radius-lg);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

@media (min-width: 768px) {
  .booking-panel {
    padding: 2rem;
  }
}

.booking-panel__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.05;
  filter: grayscale(100%);
  pointer-events: none;
}

.booking-panel__form {
  position: relative;
  z-index: 1;
}
</style>

<style>
.booking-panel .booking-step__head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.booking-panel .booking-step__num {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--outline-variant);
  color: var(--on-surface);
  background: var(--surface);
}

.booking-panel .booking-step__num--active {
  border-color: rgba(242, 202, 80, 0.35);
  background: rgba(242, 202, 80, 0.1);
  color: var(--primary);
}

.booking-panel .booking-step__title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--on-surface);
}

.booking-panel .booking-step--bordered {
  border-top: 1px solid rgba(77, 70, 53, 0.35);
  padding-top: 2rem;
  margin-top: 2rem;
}
</style>
