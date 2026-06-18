<script setup lang="ts">
import { Motion } from 'motion-v'

const links = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Contact Us', href: '/reserva' },
  { label: 'Careers', href: '#' },
]
</script>

<template>
  <footer class="gallery-footer">
    <div class="container gallery-footer__inner">
      <Motion
        as="a"
        href="/"
        class="gallery-footer__logo"
        :initial="{ opacity: 0 }"
        :whileInView="{ opacity: 1 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut' }"
      >
        BLACK CROWN
      </Motion>

      <nav class="gallery-footer__nav" aria-label="Legal y contacto">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          class="gallery-footer__link"
        >
          {{ link.label }}
        </a>
      </nav>

      <p class="gallery-footer__copy">
        © {{ new Date().getFullYear() }} Black Crown Barber. All Rights Reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.gallery-footer {
  border-top: 1px solid rgba(77, 70, 53, 0.35);
  background: var(--surface-container-lowest, #0c0f0f);
  padding-block: var(--section-padding-mobile);
}

.gallery-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  text-align: center;
}

.gallery-footer__logo {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--primary-container);
}

.gallery-footer__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem 1.5rem;
}

.gallery-footer__link {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
  transition: color var(--transition-premium);
}

.gallery-footer__link:hover {
  color: var(--primary-container);
}

.gallery-footer__copy {
  font-size: 0.9375rem;
  color: var(--on-surface-variant);
}

@media (min-width: 768px) {
  .gallery-footer__inner {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }

  .gallery-footer__nav {
    flex: 1;
    justify-content: center;
  }

  .gallery-footer__copy {
    text-align: right;
    white-space: nowrap;
  }
}
</style>
