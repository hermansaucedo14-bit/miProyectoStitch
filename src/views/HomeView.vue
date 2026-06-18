<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ServicesSection from '@/components/ServicesSection.vue'
import BookingSection from '@/components/BookingSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <Navbar variant="home" />
  <main>
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <BookingSection />
  </main>
  <SiteFooter />
</template>
