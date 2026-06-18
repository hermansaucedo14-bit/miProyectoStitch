export interface Service {
  id: string
  name: string
  price: number
  description: string
  icon: 'scissors' | 'fade' | 'beard' | 'facial'
}

export const services: Service[] = [
  {
    id: 'classic',
    name: 'Corte Clásico',
    price: 35,
    description: 'Precisión atemporal con acabado impecable y detalle en cada línea.',
    icon: 'scissors',
  },
  {
    id: 'fade',
    name: 'Fade Profesional',
    price: 40,
    description: 'Degradados limpios y transiciones suaves para un look urbano premium.',
    icon: 'fade',
  },
  {
    id: 'beard',
    name: 'Perfilado de Barba',
    price: 25,
    description: 'Contornos definidos, hidratación y acabado con toalla caliente.',
    icon: 'beard',
  },
  {
    id: 'facial',
    name: 'Tratamiento Facial',
    price: 30,
    description: 'Limpieza profunda y revitalización para un aspecto renovado.',
    icon: 'facial',
  },
]
