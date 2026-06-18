<script setup lang="ts">
import { inject } from 'vue'
import { Motion } from 'motion-v'
import type { BookingContext } from '@/composables/useBooking'

const booking = inject<BookingContext>('booking')
if (!booking) throw new Error('BookingCustomerForm requires booking provider')

const { fullName, phone, email } = booking
</script>

<template>
  <section class="booking-step booking-step--bordered">
    <div class="booking-step__head">
      <span class="booking-step__num">3</span>
      <h2 class="booking-step__title">Tus Datos</h2>
    </div>

    <Motion
      class="customer-form"
      :initial="{ opacity: 0, y: 16 }"
      :whileInView="{ opacity: 1, y: 0 }"
      :inViewOptions="{ once: true }"
      :transition="{ duration: 0.5, ease: 'easeInOut' }"
    >
      <div class="customer-form__field">
        <label for="booking-name">Nombre Completo</label>
        <input
          id="booking-name"
          v-model="fullName"
          type="text"
          required
          placeholder="Ej. Javier Soto"
        />
      </div>
      <div class="customer-form__field">
        <label for="booking-phone">Teléfono</label>
        <input
          id="booking-phone"
          v-model="phone"
          type="tel"
          required
          placeholder="+34 600 000 000"
        />
      </div>
      <div class="customer-form__field customer-form__field--full">
        <label for="booking-email">Correo Electrónico</label>
        <input
          id="booking-email"
          v-model="email"
          type="email"
          required
          placeholder="tu@email.com"
        />
      </div>
    </Motion>
  </section>
</template>

<style scoped>
.customer-form {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .customer-form {
    grid-template-columns: repeat(2, 1fr);
  }

  .customer-form__field--full {
    grid-column: 1 / -1;
  }
}

.customer-form__field label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  margin-bottom: 0.5rem;
}

.customer-form__field input {
  width: 100%;
  padding: 0.875rem 1rem;
  background: var(--surface);
  border: 1px solid rgba(77, 70, 53, 0.5);
  border-radius: var(--radius);
  color: var(--on-surface);
}

.customer-form__field input:focus {
  outline: none;
  border-color: var(--primary-container);
  box-shadow: 0 0 0 1px var(--primary-container);
}
</style>
