<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t, locale } = useI18n()
const store = useGNMStore()

onMounted(() => {
  store.fetchStats()
  store.fetchClients()
})

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: locale
  }
})

useSeoMeta({
  title: t('app.seo.title'),
  description: t('app.seo.description')
})
</script>

<template>
  <div class="bg-white relative min-h-screen selection:bg-gnm-violet/20 selection:text-slate-900">
    <!-- Global Architectural Texture (Light Theme) -->
    <div class="fixed inset-0 pointer-events-none z-0 opacity-[0.4]">
       <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.slate.200)_1px,transparent_1px)] [background-size:60px_60px]" />
    </div>

    <NuxtLayout class="relative z-10">
      <NuxtPage />
    </NuxtLayout>
    <UNotifications />
  </div>
</template>
