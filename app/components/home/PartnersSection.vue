<script setup lang="ts">
const { t } = useI18n()
const partners = [
  { name: 'HP', icon: 'i-simple-icons-hp', color: '#0096D6' },
  { name: 'Canon', icon: 'i-simple-icons-canon', color: '#CC0000' },
  { name: 'Cisco', icon: 'i-simple-icons-cisco', color: '#049FD9' },
  { name: 'Microsoft', icon: 'i-simple-icons-microsoft', color: '#737373' },
  { name: 'Dell', icon: 'i-simple-icons-dell', color: '#007DB8' },
  { name: 'Lenovo', icon: 'i-simple-icons-lenovo', color: '#E2231A' },
  { name: 'Samsung', icon: 'i-simple-icons-samsung', color: '#1428A0' },
  { name: 'Epson', icon: 'i-simple-icons-epson', color: '#003087' },
]

// Duplicate for infinite scroll effect
const allPartners = computed(() => [...partners, ...partners])
</script>

<template>
  <section class="py-20 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div class="text-center">
        <span class="inline-block text-sm font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">{{ t('partners_section.badge') }}</span>
        <h2 class="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white mb-4">
          {{ t('partners_section.title') }} <span class="text-orange-gradient">{{ t('partners_section.title_accent') }}</span>
        </h2>
        <p class="text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
          {{ t('partners_section.description') }}
        </p>
      </div>
    </div>

    <!-- Auto-scrolling carousel -->
    <div class="carousel-track-wrapper">
      <div class="carousel-track">
        <div
          v-for="(partner, i) in allPartners"
          :key="`${partner.name}-${i}`"
          class="partner-card"
        >
          <div class="partner-inner">
            <UIcon
              v-if="partner.icon"
              :name="partner.icon"
              class="w-10 h-10 mb-3"
              :style="{ color: partner.color }"
            />
            <span class="text-sm font-black text-neutral-700 dark:text-neutral-300 tracking-wide">
              {{ partner.name }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Gradient masks -->
    <div class="carousel-mask-left" />
    <div class="carousel-mask-right" />
  </section>
</template>

<style scoped>
.text-orange-gradient {
  background: linear-gradient(135deg, #FFD700, #EA580C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.carousel-track-wrapper {
  position: relative;
  overflow: hidden;
  padding: 16px 0;
}

.carousel-track {
  display: flex;
  gap: 24px;
  width: max-content;
  animation: scroll-left 30s linear infinite;
}

.carousel-track:hover {
  animation-play-state: paused;
}

@keyframes scroll-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.partner-card {
  flex-shrink: 0;
}

.partner-inner {
  width: 160px;
  height: 100px;
  background: white;
  border-radius: 16px;
  border: 1.5px solid rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
  cursor: pointer;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.05);
}

.dark .partner-inner {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.08);
}

.partner-inner:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  border-color: rgba(234, 88, 12, 0.3); /* Orange accent */
}

section {
  position: relative;
}

.carousel-mask-left,
.carousel-mask-right {
  position: absolute;
  top: 0; bottom: 0;
  width: 120px;
  z-index: 2;
  pointer-events: none;
}
.carousel-mask-left {
  left: 0;
  background: linear-gradient(to right, rgba(249, 250, 251, 1), transparent);
}
.carousel-mask-right {
  right: 0;
  background: linear-gradient(to left, rgba(249, 250, 251, 1), transparent);
}

.dark .carousel-mask-left {
  background: linear-gradient(to right, rgba(23, 23, 23, 1), transparent);
}
.dark .carousel-mask-right {
  background: linear-gradient(to left, rgba(23, 23, 23, 1), transparent);
}
</style>
