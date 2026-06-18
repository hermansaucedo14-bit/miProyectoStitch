<script setup lang="ts">
import { provide } from 'vue'
import Navbar from '@/components/Navbar.vue'
import BookingHero from '@/components/booking/BookingHero.vue'
import BookingFormPanel from '@/components/booking/BookingFormPanel.vue'
import BookingSidebar from '@/components/booking/BookingSidebar.vue'
import BookingPageFooter from '@/components/booking/BookingPageFooter.vue'
import { useBooking } from '@/composables/useBooking'

const booking = useBooking()
provide('booking', booking)
</script>

<template>
  <div class="booking-page">
    <Navbar variant="booking" />
    <main class="booking-page__main container">
      <BookingHero />
      <div class="booking-page__layout">
        <BookingFormPanel />
        <BookingSidebar />
      </div>
    </main>
    <BookingPageFooter />
  </div>
</template>

<style scoped>
.booking-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--background);
}

.booking-page__main {
  flex: 1;
  padding-top: calc(var(--header-height) + 2rem);
  padding-bottom: var(--section-padding-mobile);
}

.booking-page__layout {
  display: grid;
  gap: 2rem;
}

@media (min-width: 1024px) {
  .booking-page__main {
    padding-bottom: var(--section-padding-desktop);
  }

  .booking-page__layout {
    grid-template-columns: 1fr 340px;
    gap: 2.5rem;
    align-items: start;
  }
}

@media (min-width: 1200px) {
  .booking-page__layout {
    grid-template-columns: 2fr 1fr;
  }
}
</style>
