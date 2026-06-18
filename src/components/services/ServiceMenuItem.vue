<script setup lang="ts">
import { Motion } from 'motion-v'
import type { MenuServiceItem } from '@/data/servicesPage'

interface ServiceMenuItemProps {
  item: MenuServiceItem
  index?: number
}

const props = withDefaults(defineProps<ServiceMenuItemProps>(), {
  index: 0,
})

const priceDisplay = (price: number | string) =>
  typeof price === 'number' ? `$${price}` : price
</script>

<template>
  <Motion
    as="article"
    class="menu-item"
    :class="{ 'menu-item--featured': item.recommended }"
    :initial="{ opacity: 0, y: 16 }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="{ once: true, amount: 0.2 }"
    :transition="{ duration: 0.5, ease: 'easeInOut', delay: props.index * 0.08 }"
    :whileHover="{ x: 4 }"
  >
    <span v-if="item.recommended" class="menu-item__badge">Recomendado</span>
    <div class="menu-item__row">
      <h3 class="menu-item__name">{{ item.name }}</h3>
      <span class="menu-item__leader" aria-hidden="true" />
      <span class="menu-item__price">{{ priceDisplay(item.price) }}</span>
    </div>
    <p class="menu-item__desc">{{ item.description }}</p>
  </Motion>
</template>

<style scoped>
.menu-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.menu-item--featured {
  position: relative;
  margin-top: 0.5rem;
  padding: 1.25rem 1rem 1rem;
  border: 1px solid rgba(212, 175, 55, 0.5);
  background: rgba(212, 175, 55, 0.06);
  border-radius: var(--radius);
}

.menu-item__badge {
  position: absolute;
  top: -0.65rem;
  left: 1rem;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
  background: var(--background);
  border: 1px solid var(--primary-container);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-sm);
}

.menu-item__row {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  width: 100%;
}

.menu-item__name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--on-surface);
  white-space: nowrap;
  transition: color var(--transition-premium);
}

.menu-item:hover .menu-item__name,
.menu-item--featured .menu-item__name {
  color: var(--primary-container);
}

.menu-item__leader {
  flex: 1;
  border-bottom: 1px dashed var(--outline-variant);
  margin-bottom: 0.35rem;
  min-width: 1rem;
}

.menu-item__price {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--primary-container);
  white-space: nowrap;
}

.menu-item__desc {
  font-size: 0.9375rem;
  color: var(--on-surface-variant);
  line-height: 1.5;
  max-width: 85%;
}
</style>
