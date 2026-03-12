<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('home.seo.title'),
  description: t('home.seo.description')
})
</script>

<template>
  <main>
    <HomeHeroSection />
    <HomeServicesGrid />
    <HomeStatsSection />
    <HomeWhyChooseUs />
    <HomeOrbitPartners />
    <HomeLogosSection />
  </main>
</template>
