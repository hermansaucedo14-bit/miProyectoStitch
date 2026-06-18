<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Motion, AnimatePresence } from 'motion-v'
import { services } from '@/data/services'

interface BookingFormData {
  fullName: string
  phone: string
  service: string
  date: string
  time: string
}

const form = reactive<BookingFormData>({
  fullName: '',
  phone: '',
  service: '',
  date: '',
  time: '',
})

const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <form class="booking-form" @submit.prevent="handleSubmit">
    <div class="booking-form__field">
      <label for="fullName">Nombre Completo</label>
      <input id="fullName" v-model="form.fullName" type="text" required placeholder="Tu nombre" />
    </div>

    <div class="booking-form__field">
      <label for="phone">Teléfono</label>
      <input id="phone" v-model="form.phone" type="tel" required placeholder="+1 000 000 0000" />
    </div>

    <div class="booking-form__field">
      <label for="service">Servicio</label>
      <select id="service" v-model="form.service" required>
        <option value="" disabled>Selecciona un servicio</option>
        <option v-for="s in services" :key="s.id" :value="s.id">
          {{ s.name }} — ${{ s.price }}
        </option>
      </select>
    </div>

    <div class="booking-form__row">
      <div class="booking-form__field">
        <label for="date">Fecha</label>
        <input id="date" v-model="form.date" type="date" required />
      </div>
      <div class="booking-form__field">
        <label for="time">Hora</label>
        <input id="time" v-model="form.time" type="time" required />
      </div>
    </div>

    <Motion
      as="button"
      type="submit"
      class="btn btn--primary booking-form__submit"
      :whileHover="{ scale: 1.02 }"
      :whilePress="{ scale: 0.98 }"
    >
      Confirmar Reserva
    </Motion>

    <AnimatePresence>
      <Motion
        v-if="submitted"
        key="success"
        class="booking-form__success"
        :initial="{ opacity: 0, y: 12 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -8 }"
        :transition="{ duration: 0.4, ease: 'easeInOut' }"
        role="status"
      >
        Reserva recibida. Te contactaremos pronto para confirmar tu trono.
      </Motion>
    </AnimatePresence>
  </form>
</template>

<style scoped>
.booking-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.booking-form__field label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  margin-bottom: 0.5rem;
}

.booking-form__field input,
.booking-form__field select {
  width: 100%;
  padding: 0.875rem 1rem;
  background: var(--surface-container-high);
  border: 1px solid var(--outline-variant);
  border-radius: var(--radius);
  color: var(--on-surface);
  transition: border-color var(--transition-premium);
}

.booking-form__field input:focus,
.booking-form__field select:focus {
  outline: none;
  border-color: var(--primary-container);
}

.booking-form__row {
  display: grid;
  gap: 1rem;
}

.booking-form__submit {
  width: 100%;
  margin-top: 0.5rem;
}

.booking-form__success {
  padding: 1rem;
  border-radius: var(--radius);
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid var(--primary-container);
  color: var(--primary);
  font-size: 0.9375rem;
  text-align: center;
}

@media (min-width: 520px) {
  .booking-form__row {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
