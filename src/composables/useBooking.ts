import { ref, computed } from 'vue'
import { bookingServices, timeSlots, type BookingServiceOption } from '@/data/booking'

const defaultService = bookingServices[0]!
const defaultSlot = timeSlots.find((s) => s.available) ?? timeSlots[2]!

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function useBooking() {
  const selectedServiceId = ref<string>(defaultService.id)
  const selectedDate = ref<Date>(startOfDay(new Date()))
  const calendarMonth = ref(new Date().getMonth())
  const calendarYear = ref(new Date().getFullYear())
  const selectedTimeId = ref<string>(defaultSlot.id)
  const fullName = ref('')
  const phone = ref('')
  const email = ref('')
  const confirmed = ref(false)

  const selectedService = computed<BookingServiceOption | undefined>(() =>
    bookingServices.find((s) => s.id === selectedServiceId.value),
  )

  const selectedTimeLabel = computed(() => {
    const slot = timeSlots.find((s) => s.id === selectedTimeId.value)
    if (!slot) return ''
    const [h, m] = slot.label.split(':').map(Number)
    const period = h !== undefined && h >= 12 ? 'PM' : 'AM'
    const hour12 = h !== undefined ? (h % 12 === 0 ? 12 : h % 12) : 12
    return `${hour12}:${String(m ?? 0).padStart(2, '0')} ${period}`
  })

  const formattedDateLong = computed(() => {
    return selectedDate.value.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
    })
  })

  const calendarLabel = computed(() => {
    const date = new Date(calendarYear.value, calendarMonth.value, 1)
    return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
  })

  const morningSlots = computed(() => timeSlots.filter((s) => s.period === 'morning'))
  const afternoonSlots = computed(() => timeSlots.filter((s) => s.period === 'afternoon'))

  function isDateDisabled(date: Date): boolean {
    const today = startOfDay(new Date())
    if (date < today) return true
    return date.getDay() === 0
  }

  function selectDate(date: Date) {
    if (isDateDisabled(date)) return
    selectedDate.value = startOfDay(date)
  }

  function prevMonth() {
    if (calendarMonth.value === 0) {
      calendarMonth.value = 11
      calendarYear.value -= 1
    } else {
      calendarMonth.value -= 1
    }
  }

  function nextMonth() {
    if (calendarMonth.value === 11) {
      calendarMonth.value = 0
      calendarYear.value += 1
    } else {
      calendarMonth.value += 1
    }
  }

  function getCalendarDays(): Array<{ date: Date | null; key: string }> {
    const first = new Date(calendarYear.value, calendarMonth.value, 1)
    const startPad = (first.getDay() + 6) % 7
    const daysInMonth = new Date(calendarYear.value, calendarMonth.value + 1, 0).getDate()
    const cells: Array<{ date: Date | null; key: string }> = []

    for (let i = 0; i < startPad; i++) {
      cells.push({ date: null, key: `empty-${i}` })
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(calendarYear.value, calendarMonth.value, d)
      cells.push({ date, key: `day-${d}` })
    }
    return cells
  }

  function isSelectedDay(date: Date): boolean {
    return isSameDay(date, selectedDate.value)
  }

  function confirmBooking() {
    if (!fullName.value.trim() || !phone.value.trim() || !email.value.trim()) return
    confirmed.value = true
  }

  return {
    bookingServices,
    selectedServiceId,
    selectedService,
    selectedDate,
    calendarMonth,
    calendarYear,
    calendarLabel,
    selectedTimeId,
    selectedTimeLabel,
    formattedDateLong,
    fullName,
    phone,
    email,
    confirmed,
    morningSlots,
    afternoonSlots,
    isDateDisabled,
    isSelectedDay,
    selectDate,
    prevMonth,
    nextMonth,
    getCalendarDays,
    confirmBooking,
  }
}

export type BookingContext = ReturnType<typeof useBooking>
