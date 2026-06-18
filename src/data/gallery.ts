import { siteImages } from './images'

export type GalleryCategory = 'todos' | 'cortes' | 'barba' | 'ambiente' | 'productos'

export interface GalleryItem {
  id: string
  categories: GalleryCategory[]
  tag: string
  src: string
  alt: string
  layout: 'fade' | 'tools' | 'barber' | 'interior' | 'storefront' | 'mastery'
}

export const galleryFilters: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'barba', label: 'Barba' },
  { id: 'ambiente', label: 'Ambiente' },
  { id: 'productos', label: 'Productos' },
]

/** Orden masonry: col1 fade→interior, col2 tools→storefront, col3 barber→mastery */
export const galleryItems: GalleryItem[] = [
  {
    id: 'fade-detail',
    categories: ['cortes', 'barba'],
    tag: 'Corte & Barba',
    layout: 'fade',
    alt: 'Retrato con fade y barba perfilada',
    src: siteImages.gallery.fade,
  },
  {
    id: 'tools',
    categories: ['productos'],
    tag: 'Productos',
    layout: 'tools',
    alt: 'Herramientas doradas, navaja y productos Apothecary',
    src: siteImages.gallery.tools,
  },
  {
    id: 'barber-work',
    categories: ['cortes', 'ambiente'],
    tag: 'Técnico',
    layout: 'barber',
    alt: 'Barbero atendiendo a un cliente en el local',
    src: siteImages.gallery.barber,
  },
  {
    id: 'shop-interior',
    categories: ['ambiente'],
    tag: 'Ambiente',
    layout: 'interior',
    alt: 'Estantería con productos premium y sillones de cuero',
    src: siteImages.gallery.interior,
  },
  {
    id: 'storefront',
    categories: ['ambiente'],
    tag: 'Ambiente',
    layout: 'storefront',
    alt: 'Fachada nocturna Black Crown con letrero dorado',
    src: siteImages.gallery.storefront,
  },
  {
    id: 'mastery',
    categories: ['todos', 'cortes', 'barba', 'ambiente', 'productos'],
    tag: 'Maestría',
    layout: 'mastery',
    alt: '',
    src: '',
  },
]

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'todos') return items
  return items.filter((item) => item.categories.includes(category))
}
