<script setup lang="ts">
import { computed, ref } from 'vue'
import { AnimatePresence } from 'motion-v'
import GalleryItemCard from './GalleryItemCard.vue'
import GalleryFilters from './GalleryFilters.vue'
import {
  galleryItems,
  filterGalleryItems,
  type GalleryCategory,
} from '@/data/gallery'

const activeFilter = ref<GalleryCategory>('todos')

const filteredItems = computed(() =>
  filterGalleryItems(galleryItems, activeFilter.value),
)
</script>

<template>
  <GalleryFilters v-model:active-filter="activeFilter" />

  <section class="gallery-grid section" aria-label="Galería de imágenes">
    <div class="container">
      <div class="gallery-grid__masonry">
        <AnimatePresence mode="popLayout">
          <GalleryItemCard
            v-for="(item, index) in filteredItems"
            :key="`${activeFilter}-${item.id}`"
            :item="item"
            :index="index"
          />
        </AnimatePresence>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery-grid {
  padding-top: 0;
}

/* Masonry 3 columnas — flujo como el diseño Stitch / mockup */
.gallery-grid__masonry {
  column-count: 1;
  column-gap: 1.5rem;
}

.gallery-grid__masonry :deep(.gallery-card) {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}

@media (min-width: 640px) {
  .gallery-grid__masonry {
    column-count: 2;
  }
}

@media (min-width: 1024px) {
  .gallery-grid__masonry {
    column-count: 3;
  }
}
</style>
