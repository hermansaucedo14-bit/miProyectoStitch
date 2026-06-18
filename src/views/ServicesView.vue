<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import ServicesHero from '@/components/services/ServicesHero.vue'
import ServicesHaircutsSection from '@/components/services/ServicesHaircutsSection.vue'
import ServicesTechSection from '@/components/services/ServicesTechSection.vue'
import ServicesCta from '@/components/services/ServicesCta.vue'
import ServicesPageFooter from '@/components/services/ServicesPageFooter.vue'
</script>

<template>
  <div class="services-page">
    <Navbar variant="services" />
    <main>
      <ServicesHero />
      <ServicesHaircutsSection />
      <ServicesTechSection />
      <ServicesCta />
    </main>
    <ServicesPageFooter />
  </div>
</template>

<style scoped>
.services-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--background);
}

main {
  flex: 1;
}
</style>
