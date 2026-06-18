export interface BookingServiceOption {
  id: string
  name: string
  price: number
  description: string
  recommended?: boolean
}

export const bookingServices: BookingServiceOption[] = [
  {
    id: 'signature',
    name: 'Corte Signature',
    price: 35,
    description: 'Corte a tijera o máquina, lavado premium y peinado.',
  },
  {
    id: 'fade_pro',
    name: 'Fade Pro',
    price: 30,
    description: 'Desvanecido perfecto con navaja, acabado impecable.',
  },
  {
    id: 'beard',
    name: 'Perfilado de Barba',
    price: 25,
    description: 'Toalla caliente, aceite esencial y diseño a navaja.',
  },
  {
    id: 'pack',
    name: 'Pack Black Crown',
    price: 55,
    description: 'Corte Signature + Perfilado de Barba VIP.',
    recommended: true,
  },
]

export interface TimeSlot {
  id: string
  label: string
  period: 'morning' | 'afternoon'
  available: boolean
}

export const timeSlots: TimeSlot[] = [
  { id: '10:00', label: '10:00', period: 'morning', available: false },
  { id: '11:00', label: '11:00', period: 'morning', available: true },
  { id: '12:00', label: '12:00', period: 'morning', available: true },
  { id: '14:00', label: '14:00', period: 'afternoon', available: true },
  { id: '15:30', label: '15:30', period: 'afternoon', available: true },
  { id: '17:00', label: '17:00', period: 'afternoon', available: true },
  { id: '18:30', label: '18:30', period: 'afternoon', available: true },
  { id: '19:30', label: '19:30', period: 'afternoon', available: false },
]

export const shopInfo = {
  address: 'Calle del Cobre 123, Distrito Centro',
  city: 'Ciudad, CP 28001',
  hoursWeek: 'Lun – Sáb: 10:00 – 20:00',
  hoursSun: 'Dom: Cerrado',
} as const
