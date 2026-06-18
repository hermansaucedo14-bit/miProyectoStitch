<script setup lang="ts">
import { Motion } from 'motion-v'

const navGroups = [
  {
    title: 'Navegación',
    links: [
      { label: 'Servicios', href: '/servicios' },
      { label: 'Galería', href: '/galeria' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Reservar', href: '/reserva' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidad', href: '#' },
      { label: 'Términos', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
]

const socials = [
  { label: 'Instagram', href: '#', icon: 'IG' },
  { label: 'Facebook', href: '#', icon: 'FB' },
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__main">
      <Motion
        class="footer__brand"
        :initial="{ opacity: 0, y: 20 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :inViewOptions="{ once: true }"
        :transition="{ duration: 0.5, ease: 'easeInOut' }"
      >
        <span class="footer__logo">BLACK CROWN BARBER</span>
        <p class="footer__tagline">
          Elegancia urbana, precisión de maestro y el estándar que tu imagen merece.
        </p>
        <div class="footer__socials">
          <a
            v-for="s in socials"
            :key="s.label"
            :href="s.href"
            class="footer__social"
            :aria-label="s.label"
          >
            {{ s.icon }}
          </a>
        </div>
      </Motion>

      <div class="footer__links">
        <Motion
          v-for="(group, gi) in navGroups"
          :key="group.title"
          class="footer__col"
          :initial="{ opacity: 0, y: 16 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :inViewOptions="{ once: true }"
          :transition="{ duration: 0.5, ease: 'easeInOut', delay: gi * 0.08 }"
        >
          <h3 class="footer__col-title">{{ group.title }}</h3>
          <ul>
            <li v-for="link in group.links" :key="link.label">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </Motion>
      </div>
    </div>

    <div class="footer__bar">
      <div class="container">
        <p>© {{ new Date().getFullYear() }} Black Crown Barber. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--surface-container-lowest, #0c0f0f);
  border-top: 1px solid var(--outline-variant);
  padding-top: 3rem;
}

.footer__main {
  display: grid;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
}

.footer__logo {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--primary-container);
}

.footer__tagline {
  margin-top: 1rem;
  max-width: 22rem;
  color: var(--on-surface-variant);
  font-size: 0.9375rem;
}

.footer__socials {
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.footer__social {
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--outline-variant);
  border-radius: var(--radius);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--primary-container);
  transition: border-color var(--transition-premium);
}

.footer__social:hover {
  border-color: var(--primary-container);
}

.footer__links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.footer__col-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary-container);
  margin-bottom: 1rem;
}

.footer__col a {
  display: block;
  padding: 0.35rem 0;
  font-size: 0.875rem;
  color: var(--on-surface-variant);
  transition: color var(--transition-premium);
}

.footer__col a:hover {
  color: var(--on-surface);
}

.footer__bar {
  border-top: 1px solid var(--outline-variant);
  padding-block: 1.25rem;
}

.footer__bar p {
  font-size: 0.8125rem;
  color: var(--outline);
  text-align: center;
}

@media (min-width: 768px) {
  .footer__main {
    grid-template-columns: 1.2fr 1fr;
    align-items: start;
  }
}
</style>
