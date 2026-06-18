<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Motion, AnimatePresence } from 'motion-v'

type NavbarVariant = 'home' | 'gallery' | 'booking' | 'services'

interface NavLink {
  name: string
  to: string
  routeName?: string
}

const props = withDefaults(
  defineProps<{
    variant?: NavbarVariant
  }>(),
  { variant: 'home' },
)

const route = useRoute()
const menuOpen = ref(false)

const navLinks = computed<NavLink[]>(() => [
  { name: 'Galería', to: '/galeria', routeName: 'gallery' },
  { name: 'Servicios', to: '/servicios', routeName: 'services' },
  { name: 'Nosotros', to: '/#nosotros' },
  { name: 'Reservas', to: '/reserva', routeName: 'booking' },
])

const logoText = computed(() => {
  if (props.variant === 'gallery' || props.variant === 'services') return 'BLACK CROWN'
  return 'BLACK CROWN BARBER'
})

const showLogoIcon = computed(
  () => props.variant === 'services' || props.variant === 'gallery',
)

const ctaLabel = computed(() => {
  if (props.variant === 'gallery' || props.variant === 'services') return 'Book Now'
  if (props.variant === 'booking') return 'Reservar'
  return 'Reservar Ahora'
})

function isActive(link: NavLink): boolean {
  if (link.routeName) {
    return route.name === link.routeName
  }
  return false
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <Motion
    as="header"
    class="navbar"
    :class="{
      'navbar--compact': variant === 'gallery' || variant === 'booking' || variant === 'services',
    }"
    :initial="{ opacity: 0, y: -20 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.5, ease: 'easeInOut' }"
  >
    <div class="navbar__inner container">
      <RouterLink to="/" class="navbar__logo" @click="closeMenu">
        <span v-if="showLogoIcon" class="navbar__logo-icon" aria-hidden="true">✂</span>
        {{ logoText }}
      </RouterLink>

      <nav class="navbar__links" aria-label="Principal">
        <RouterLink
          v-for="link in navLinks"
          :key="link.name"
          :to="link.to"
          class="navbar__link"
          :class="{ 'navbar__link--active': isActive(link) }"
        >
          {{ link.name }}
        </RouterLink>
      </nav>

      <RouterLink to="/reserva" class="btn btn--primary navbar__cta">
        {{ ctaLabel }}
      </RouterLink>

      <button
        type="button"
        class="navbar__toggle"
        :aria-expanded="menuOpen"
        aria-label="Abrir menú"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
        <span />
      </button>
    </div>

    <AnimatePresence>
      <Motion
        v-if="menuOpen"
        key="mobile-menu"
        as="nav"
        class="navbar__mobile"
        :initial="{ opacity: 0, height: 0 }"
        :animate="{ opacity: 1, height: 'auto' }"
        :exit="{ opacity: 0, height: 0 }"
        :transition="{ duration: 0.4, ease: 'easeInOut' }"
        aria-label="Menú móvil"
      >
        <RouterLink
          v-for="link in navLinks"
          :key="link.name"
          :to="link.to"
          class="navbar__mobile-link"
          @click="closeMenu"
        >
          {{ link.name }}
        </RouterLink>
        <RouterLink to="/reserva" class="btn btn--primary" @click="closeMenu">
          {{ ctaLabel }}
        </RouterLink>
      </Motion>
    </AnimatePresence>
  </Motion>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--header-height);
  background: rgba(18, 20, 20, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--outline-variant);
}

.navbar--compact .navbar__logo {
  font-size: clamp(0.85rem, 2vw, 1.05rem);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  gap: 1rem;
}

.navbar__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(0.7rem, 2vw, 0.95rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--primary-container);
  white-space: nowrap;
  text-transform: uppercase;
}

.navbar__logo-icon {
  font-size: 1.35rem;
}

.navbar__links {
  display: none;
  align-items: center;
  gap: 2rem;
}

.navbar__link {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  position: relative;
  padding-bottom: 4px;
  transition: color var(--transition-premium);
}

.navbar__link:hover,
.navbar__link--active {
  color: var(--primary-container);
}

.navbar__link--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--primary-container);
}

.navbar__cta {
  display: none;
}

.navbar__toggle {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  background: transparent;
  border: none;
  cursor: pointer;
}

.navbar__toggle span {
  display: block;
  height: 2px;
  width: 22px;
  background: var(--primary-container);
}

.navbar__mobile {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem var(--container-margin) 1.5rem;
  border-top: 1px solid var(--outline-variant);
  background: rgba(18, 20, 20, 0.98);
}

.navbar__mobile-link {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--on-surface);
}

@media (min-width: 900px) {
  .navbar__links {
    display: flex;
  }

  .navbar__cta {
    display: inline-flex;
  }

  .navbar__toggle {
    display: none;
  }

  .navbar__mobile {
    display: none !important;
  }
}
</style>
