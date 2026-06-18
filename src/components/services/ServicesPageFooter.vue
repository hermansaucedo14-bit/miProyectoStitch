<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <footer class="services-footer">
    <div class="container services-footer__inner">
      <Motion class="services-footer__brand" :whileInView="{ opacity: 1 }" :initial="{ opacity: 0 }">
        <span aria-hidden="true">✂</span>
        BLACK CROWN
      </Motion>
      <nav class="services-footer__nav" aria-label="Legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="/reserva">Contact Us</a>
        <a href="#">Careers</a>
      </nav>
      <p class="services-footer__copy">
        © {{ new Date().getFullYear() }} Black Crown Barber. All Rights Reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.services-footer {
  border-top: 1px solid rgba(77, 70, 53, 0.35);
  background: var(--surface-container-lowest, #0c0f0f);
  padding-block: var(--section-padding-mobile);
}

.services-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  text-align: center;
}

.services-footer__brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--primary-container);
}

.services-footer__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem 1.5rem;
}

.services-footer__nav a {
  font-size: 12px;
  color: var(--on-surface-variant);
  text-transform: capitalize;
}

.services-footer__nav a:hover {
  color: var(--primary-container);
}

.services-footer__copy {
  font-size: 0.875rem;
  color: var(--on-surface-variant);
}

@media (min-width: 768px) {
  .services-footer__inner {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }

  .services-footer__nav {
    flex: 1;
    justify-content: center;
  }
}
</style>
