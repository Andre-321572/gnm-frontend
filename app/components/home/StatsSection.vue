<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import { useGNMStore } from '~/stores/gnm'

const { t } = useI18n()
const store = useGNMStore()

onMounted(async () => {
  await store.fetchStats()
})

const stats = computed(() => [
  { label: 'Projets Réalisés', value: parseInt(store.stats.clients) || 150, suffix: '+' },
  { label: 'Taux de Satisfaction', value: 99, suffix: '%' },
  { label: 'Années d\'Expérience', value: parseInt(store.stats.experience) || 10, suffix: '+' },
  { label: 'Support Réactif', value: 24, suffix: '/7' }
])

// Minimal counter animation ref logic
const sectionRef = ref(null)
const animated = ref(false)

useIntersectionObserver(
  sectionRef,
  (entries) => {
    if (entries && entries[0]?.isIntersecting && !animated.value) {
      animated.value = true
    }
  },
  { threshold: 0.1 }
)

const countUp = (val: number) => {
  return animated.value ? val : 0;
}
</script>

<template>
  <section 
    ref="sectionRef"
    class="py-24 relative overflow-hidden bg-gradient-to-r from-gnm-blue via-gnm-violet to-gnm-blue bg-[length:200%_100%] animate-gradientShift"
  >
    <!-- Geometric abstract shapes floating in background -->
    <div class="absolute inset-0 z-0">
      <div class="absolute top-10 left-[10%] w-64 h-64 border border-white/20 rotate-45 rounded-3xl animate-slow-spin"></div>
      <div class="absolute bottom-10 right-[10%] w-96 h-96 border border-white/10 rotate-12 rounded-full animate-float delay-300"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10">
      
      <!-- Stats Row -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/20">
        <div 
          v-for="(stat, index) in stats" 
          :key="index"
          class="flex flex-col items-center justify-center p-6 text-center animate-reveal-up"
          :style="{ animationDelay: `${0.1 * index}s` }"
        >
          <!-- Counter value -->
          <div class="text-4xl lg:text-6xl font-black text-white mb-4 tracking-tighter drop-shadow-md">
            {{ countUp(stat.value) }}{{ stat.suffix }}
          </div>
          
          <!-- Label -->
          <div class="text-sm md:text-base font-bold text-white/80 uppercase tracking-widest leading-snug">
            {{ stat.label }}
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@keyframes gradientShift {
  0% { background-position: 0% center; }
  50% { background-position: 100% center; }
  100% { background-position: 0% center; }
}

.animate-gradientShift {
  animation: gradientShift 15s ease infinite;
}
</style>
