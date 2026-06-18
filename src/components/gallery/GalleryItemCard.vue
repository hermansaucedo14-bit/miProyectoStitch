<script setup lang="ts">
import { Motion } from 'motion-v'
import type { GalleryItem } from '@/data/gallery'

interface GalleryItemCardProps {
  item: GalleryItem
  index?: number
}

const props = withDefaults(defineProps<GalleryItemCardProps>(), {
  index: 0,
})

const isMastery = props.item.layout === 'mastery'
</script>

<template>
  <Motion
    v-if="isMastery"
    :key="item.id"
    as="article"
    class="gallery-card gallery-card--mastery"
    :class="`gallery-card--${item.layout}`"
    layout
    :initial="{ opacity: 0, scale: 0.96 }"
    :animate="{ opacity: 1, scale: 1 }"
    :exit="{ opacity: 0, scale: 0.94 }"
    :transition="{ duration: 0.45, ease: 'easeInOut', delay: index * 0.05 }"
    :whileHover="{ y: -4 }"
  >
    <div class="gallery-card__pattern" aria-hidden="true" />
    <div class="gallery-card__mastery-content">
      <span class="gallery-card__mastery-icon" aria-hidden="true">✂</span>
      <h3 class="gallery-card__mastery-title">Maestría</h3>
    </div>
  </Motion>

  <Motion
    v-else
    :key="item.id"
    as="article"
    class="gallery-card"
    :class="`gallery-card--${item.layout}`"
    layout
    :initial="{ opacity: 0, y: 24 }"
    :animate="{ opacity: 1, y: 0 }"
    :exit="{ opacity: 0, scale: 0.95 }"
    :transition="{ duration: 0.5, ease: 'easeInOut', delay: index * 0.07 }"
    :whileHover="{ y: -6 }"
  >
    <img
      :src="item.src"
      :alt="item.alt"
      class="gallery-card__img"
      loading="lazy"
    />
    <div class="gallery-card__overlay">
      <span class="gallery-card__tag">{{ item.tag }}</span>
    </div>
  </Motion>
</template>

<style scoped>
.gallery-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(77, 70, 53, 0.35);
  background: var(--surface-container-high);
  will-change: transform;
}

.gallery-card:not(.gallery-card--mastery)::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.08) 0%,
    transparent 45%,
    rgba(0, 0, 0, 0.35) 100%
  );
}

.gallery-card__img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  /* B/N premium: alto contraste y negros profundos como el mockup */
  filter: grayscale(100%) contrast(1.28) brightness(0.86);
  transition:
    filter 0.55s ease-in-out,
    transform 0.55s ease-in-out;
}

.gallery-card:hover .gallery-card__img {
  filter: grayscale(100%) contrast(1.18) brightness(0.96);
  transform: scale(1.03);
}

.gallery-card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 1.25rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.82) 0%, transparent 55%);
  opacity: 0;
  transition: opacity 0.35s ease-in-out;
}

.gallery-card:hover .gallery-card__overlay {
  opacity: 1;
}

.gallery-card__tag {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
  border: 1px solid var(--primary-container);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.gallery-card--mastery {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-container);
  min-height: 280px;
}

.gallery-card__pattern {
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: radial-gradient(var(--primary-container) 1px, transparent 1px);
  background-size: 16px 16px;
}

.gallery-card__mastery-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 1.5rem;
}

.gallery-card__mastery-icon {
  display: block;
  font-size: 2rem;
  color: var(--primary-container);
  margin-bottom: 1rem;
}

.gallery-card__mastery-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--on-surface);
}
</style>
