export interface MenuServiceItem {
  id: string
  name: string
  price: number | string
  description: string
  recommended?: boolean
}

export interface TechServiceItem {
  id: string
  name: string
  priceLabel: string
  description: string
}

export const haircutServices: MenuServiceItem[] = [
  {
    id: 'signature',
    name: 'Corte Signature',
    price: 35,
    description:
      'Asesoramiento de imagen, lavado premium, corte a tijera o máquina, y peinado final con productos de la casa.',
  },
  {
    id: 'fade',
    name: 'Fade / Degradado Pro',
    price: 40,
    description:
      'Desvanecido perfecto con navaja o trimmer, transición impecable. Incluye lavado y estilizado.',
  },
  {
    id: 'beard',
    name: 'Perfilado de Barba Real',
    price: 25,
    description:
      'Ritual de toalla caliente, perfilado con navaja tradicional, aceites esenciales y bálsamo hidratante.',
  },
  {
    id: 'pack',
    name: 'Pack Black Crown',
    price: 60,
    description:
      'La experiencia completa: Corte Signature, Perfilado de Barba Real y aplicación de mascarilla facial purificante Black Peel.',
    recommended: true,
  },
]

export const technicalServices: TechServiceItem[] = [
  {
    id: 'perms',
    name: 'Ondulaciones / Perms',
    priceLabel: 'Desde $50',
    description: 'Texturizado moderno para dar volumen y movimiento natural al cabello lacio.',
  },
  {
    id: 'color',
    name: 'Decoloración y Color',
    priceLabel: 'Desde $70',
    description:
      'Platinados, camuflaje de canas o colores fantasía utilizando productos de alta gama que protegen la fibra capilar.',
  },
  {
    id: 'hydration',
    name: 'Tratamiento de Hidratación',
    priceLabel: '$30',
    description:
      'Recuperación profunda con keratina y aceites naturales para cabello seco o dañado por procesos químicos.',
  },
]
