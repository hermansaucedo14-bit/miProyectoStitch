<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import GalleryHero from '@/components/gallery/GalleryHero.vue'
import GalleryGrid from '@/components/gallery/GalleryGrid.vue'
import GalleryCta from '@/components/gallery/GalleryCta.vue'
import GalleryFooter from '@/components/gallery/GalleryFooter.vue'
</script>

<template>
  <div class="gallery-page">
    <Navbar variant="gallery" />
    <main>
      <GalleryHero />
      <GalleryGrid />
      <GalleryCta />
    </main>
    <GalleryFooter />
  </div>
</template>

<style scoped>
.gallery-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--background);
}

main {
  flex: 1;
}
</style>
