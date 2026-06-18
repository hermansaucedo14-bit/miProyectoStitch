<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <footer class="booking-footer">
    <div class="container booking-footer__inner">
      <Motion
        as="a"
        href="/"
        class="booking-footer__logo"
        :initial="{ opacity: 0 }"
        :whileInView="{ opacity: 1 }"
        :inViewOptions="{ once: true }"
      >
        Black Crown Barber
      </Motion>
      <p class="booking-footer__copy">
        © {{ new Date().getFullYear() }} Black Crown Barber. Urban Elite Grooming.
      </p>
      <nav class="booking-footer__nav" aria-label="Legal">
        <a href="#">Privacidad</a>
        <a href="#">Términos</a>
        <a href="/reserva">Contacto</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.booking-footer {
  border-top: 1px solid rgba(77, 70, 53, 0.35);
  background: var(--surface-container-lowest, #0c0f0f);
  padding-block: var(--section-padding-mobile);
}

.booking-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  text-align: center;
}

.booking-footer__logo {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--primary-container);
  opacity: 0.9;
}

.booking-footer__copy {
  font-size: 0.9375rem;
  color: var(--on-surface-variant);
}

.booking-footer__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
}

.booking-footer__nav a {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--on-surface-variant);
}

.booking-footer__nav a:hover {
  color: var(--primary-container);
}

@media (min-width: 768px) {
  .booking-footer__inner {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }

  .booking-footer__nav {
    gap: 1.5rem;
  }
}
</style>
