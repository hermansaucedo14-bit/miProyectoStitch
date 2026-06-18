import imagen1 from '@/asets/imagen1.png'
import imagen2 from '@/asets/imagen2.png'
import imagen3 from '@/asets/imagen3.png'
import imagen4 from '@/asets/imagen4.png'
import imagen5 from '@/asets/imagen5.png'
import imagen6 from '@/asets/imagen6.png'

/** Imágenes locales en src/asets — compartidas entre home y galería */
export const siteImages = {
  /** Interior premium con espejos iluminados */
  hero: imagen3,
  /** Fachada Black Crown de noche */
  about: imagen6,
  gallery: {
    /** Retrato fade y barba */
    fade: imagen4,
    /** Productos y herramientas premium */
    tools: imagen5,
    /** Barbero en servicio */
    barber: imagen2,
    /** Estantería y ambiente del club */
    interior: imagen1,
    /** Exterior / experiencia de marca */
    storefront: imagen6,
  },
} as const
