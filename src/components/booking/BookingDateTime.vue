<script setup lang="ts">
import { inject } from 'vue'
import { Motion } from 'motion-v'
import type { BookingContext } from '@/composables/useBooking'

const booking = inject<BookingContext>('booking')
if (!booking) throw new Error('BookingDateTime requires booking provider')

const {
  calendarLabel,
  selectedTimeId,
  morningSlots,
  afternoonSlots,
  isDateDisabled,
  isSelectedDay,
  selectDate,
  prevMonth,
  nextMonth,
  getCalendarDays,
} = booking

const weekDays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']
const transition = { duration: 0.4, ease: 'easeInOut' as const }
</script>

<template>
  <section class="booking-step booking-step--bordered">
    <div class="booking-step__head">
      <span class="booking-step__num">2</span>
      <h2 class="booking-step__title">Día y Hora</h2>
    </div>

    <div class="datetime-grid">
      <div class="calendar">
        <div class="calendar__nav">
          <button type="button" class="calendar__btn" aria-label="Mes anterior" @click="prevMonth">
            ‹
          </button>
          <span class="calendar__label">{{ calendarLabel }}</span>
          <button type="button" class="calendar__btn" aria-label="Mes siguiente" @click="nextMonth">
            ›
          </button>
        </div>

        <div class="calendar__weekdays">
          <span v-for="day in weekDays" :key="day">{{ day }}</span>
        </div>

        <div class="calendar__days">
          <template v-for="cell in getCalendarDays()" :key="cell.key">
            <span v-if="!cell.date" class="calendar__day calendar__day--empty" />
            <Motion
              v-else
              as="button"
              type="button"
              class="calendar__day"
              :class="{
                'calendar__day--selected': isSelectedDay(cell.date),
                'calendar__day--disabled': isDateDisabled(cell.date),
              }"
              :disabled="isDateDisabled(cell.date)"
              :whileHover="isDateDisabled(cell.date) ? undefined : { scale: 1.05 }"
              :whilePress="isDateDisabled(cell.date) ? undefined : { scale: 0.95 }"
              @click="selectDate(cell.date)"
            >
              {{ cell.date.getDate() }}
            </Motion>
          </template>
        </div>
      </div>

      <div class="slots">
        <div class="slots__group">
          <h3 class="slots__label">Mañana</h3>
          <div class="slots__grid">
            <Motion
              v-for="(slot, i) in morningSlots"
              :key="slot.id"
              as="button"
              type="button"
              class="slot-btn"
              :class="{
                'slot-btn--selected': selectedTimeId === slot.id,
                'slot-btn--disabled': !slot.available,
              }"
              :disabled="!slot.available"
              :initial="{ opacity: 0, scale: 0.92 }"
              :animate="{ opacity: 1, scale: 1 }"
              :transition="{ ...transition, delay: i * 0.04 }"
              :whileHover="slot.available ? { scale: 1.03 } : undefined"
              @click="slot.available && (selectedTimeId = slot.id)"
            >
              {{ slot.label }}
            </Motion>
          </div>
        </div>

        <div class="slots__group">
          <h3 class="slots__label">Tarde</h3>
          <div class="slots__grid">
            <Motion
              v-for="(slot, i) in afternoonSlots"
              :key="slot.id"
              as="button"
              type="button"
              class="slot-btn"
              :class="{
                'slot-btn--selected': selectedTimeId === slot.id,
                'slot-btn--disabled': !slot.available,
              }"
              :disabled="!slot.available"
              :initial="{ opacity: 0, scale: 0.92 }"
              :animate="{ opacity: 1, scale: 1 }"
              :transition="{ ...transition, delay: 0.12 + i * 0.04 }"
              :whileHover="slot.available ? { scale: 1.03 } : undefined"
              @click="slot.available && (selectedTimeId = slot.id)"
            >
              {{ slot.label }}
            </Motion>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.datetime-grid {
  display: grid;
  gap: 2rem;
}

@media (min-width: 768px) {
  .datetime-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.calendar {
  padding: 1rem;
  background: var(--surface);
  border: 1px solid rgba(77, 70, 53, 0.35);
  border-radius: var(--radius);
}

.calendar__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.calendar__btn {
  background: none;
  border: none;
  color: var(--on-surface-variant);
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  line-height: 1;
}

.calendar__btn:hover {
  color: var(--primary-container);
}

.calendar__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface);
}

.calendar__weekdays,
.calendar__days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.25rem;
  text-align: center;
}

.calendar__weekdays {
  margin-bottom: 0.5rem;
  font-size: 11px;
  color: var(--on-surface-variant);
}

.calendar__day {
  padding: 0.5rem;
  font-size: 0.875rem;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  color: var(--on-surface);
  cursor: pointer;
}

.calendar__day--empty {
  pointer-events: none;
}

.calendar__day--selected {
  background: rgba(212, 175, 55, 0.2);
  border-color: rgba(212, 175, 55, 0.5);
  color: var(--primary-container);
  font-weight: 700;
}

.calendar__day--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.calendar__day:not(.calendar__day--disabled):not(.calendar__day--selected):hover {
  background: var(--surface-variant);
}

.slots__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  margin-bottom: 0.75rem;
}

.slots__group + .slots__group {
  margin-top: 1.5rem;
}

.slots__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.slot-btn {
  padding: 0.5rem;
  font-size: 0.875rem;
  background: var(--surface);
  border: 1px solid rgba(77, 70, 53, 0.5);
  border-radius: var(--radius);
  color: var(--on-surface);
  cursor: pointer;
}

.slot-btn--selected {
  border-color: var(--primary-container);
  background: rgba(212, 175, 55, 0.12);
  color: var(--primary-container);
}

.slot-btn--disabled {
  opacity: 0.45;
  text-decoration: line-through;
  cursor: not-allowed;
}

.slot-btn:not(.slot-btn--disabled):not(.slot-btn--selected):hover {
  border-color: var(--primary-container);
  color: var(--primary-container);
}
</style>
