<script setup lang="ts">
import { Motion } from 'motion-v'
import type { Service } from '@/data/services'

interface ServiceCardProps {
  service: Service
  index?: number
}

const props = withDefaults(defineProps<ServiceCardProps>(), {
  index: 0,
})

const icons: Record<Service['icon'], string> = {
  scissors: '✂',
  fade: '◈',
  beard: '☰',
  facial: '✦',
}
</script>

<template>
  <Motion
    as="article"
    class="service-card"
    :initial="{ opacity: 0, y: 28 }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="{ once: true, amount: 0.3 }"
    :transition="{ duration: 0.5, ease: 'easeInOut', delay: props.index * 0.1 }"
    :whileHover="{ y: -4 }"
  >
    <span class="service-card__icon" aria-hidden="true">{{ icons[service.icon] }}</span>
    <div class="service-card__body">
      <div class="service-card__header">
        <h3 class="service-card__name">{{ service.name }}</h3>
        <span class="service-card__price">${{ service.price }}</span>
      </div>
      <p class="service-card__desc">{{ service.description }}</p>
    </div>
  </Motion>
</template>

<style scoped>
.service-card {
  display: flex;
  gap: 1.25rem;
  padding: 1.5rem;
  background: var(--surface-container-high);
  border: 1px solid var(--outline-variant);
  border-radius: var(--radius);
  border-top: 2px solid var(--primary-container);
}

.service-card__icon {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: var(--primary-container);
}

.service-card__body {
  flex: 1;
  min-width: 0;
}

.service-card__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.service-card__name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--on-surface);
}

.service-card__price {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--primary-container);
  white-space: nowrap;
}

.service-card__desc {
  font-size: 0.9375rem;
  color: var(--on-surface-variant);
  line-height: 1.5;
}
</style>
