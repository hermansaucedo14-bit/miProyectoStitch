<script setup lang="ts">
import { Motion } from 'motion-v'
import { galleryFilters, type GalleryCategory } from '@/data/gallery'

const activeFilter = defineModel<GalleryCategory>('activeFilter', { required: true })

const transition = { duration: 0.4, ease: 'easeInOut' as const }
</script>

<template>
  <section class="gallery-filters" aria-label="Filtrar galería">
    <div class="container gallery-filters__inner">
      <Motion
        v-for="(filter, index) in galleryFilters"
        :key="filter.id"
        as="button"
        type="button"
        class="gallery-filters__btn"
        :class="{ 'gallery-filters__btn--active': activeFilter === filter.id }"
        :initial="{ opacity: 0, y: 12 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...transition, delay: index * 0.06 }"
        :whileHover="{ y: -2 }"
        :whilePress="{ scale: 0.97 }"
        @click="activeFilter = filter.id"
      >
        {{ filter.label }}
        <Motion
          v-if="activeFilter === filter.id"
          class="gallery-filters__underline"
          layoutId="gallery-filter-underline"
          :transition="{ duration: 0.35, ease: 'easeInOut' }"
        />
      </Motion>
    </div>
  </section>
</template>

<style scoped>
.gallery-filters {
  padding-bottom: 2.5rem;
}

.gallery-filters__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem 1.75rem;
}

.gallery-filters__btn {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem 0 0.5rem;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  transition: color var(--transition-premium);
}

.gallery-filters__btn:hover,
.gallery-filters__btn--active {
  color: var(--primary-container);
}

.gallery-filters__underline {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--primary-container);
  border-radius: 1px;
}
</style>
