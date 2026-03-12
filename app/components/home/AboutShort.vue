<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t } = useI18n()
const localePath = useLocalePath()
const store = useGNMStore()

const stats = computed(() => [
  { label: t('about_short.stats.exp'), value: store.stats.experience + '+', icon: 'i-lucide-award' },
  { label: t('about_short.stats.clients'), value: store.stats.clients + '+', icon: 'i-lucide-users' },
  { label: t('about_short.stats.partners'), value: store.stats.partners + '+', icon: 'i-lucide-handshake' }
])
</script>

<template>
  <section class="py-40 bg-white relative overflow-hidden">
    <!-- Subtle Background element -->
    <div class="glow-orb top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gnm-violet/5 rounded-full blur-[150px] pointer-events-none" />
    
    <div class="container mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        <!-- Left Column: Content -->
        <div class="lg:col-span-7 animate-reveal-up">
          <span class="text-sm font-black uppercase tracking-[0.5em] text-gnm-violet mb-8 block italic">{{ t('about_short.badge') }}</span>
          
          <h2 class="text-3xl sm:text-5xl font-black text-slate-950 leading-[0.9] mb-8 tracking-tight uppercase">
            {{ t('about_short.title') }} <br> 
            <span class="text-gradient-premium select-none italic underline decoration-slate-100 decoration-8 underline-offset-16">{{ t('about_short.title_accent') }}</span>
          </h2>
          
          <p class="text-base lg:text-lg text-slate-500 max-w-xl leading-relaxed mb-10 font-normal italic border-l-2 border-slate-100 pl-6">
            {{ t('about_short.description') }}
          </p>

          <div class="flex flex-wrap items-center gap-8">
            <NuxtLink 
              :to="localePath('/about')" 
              class="px-10 py-5 bg-slate-950 text-white font-black rounded-2xl hover:bg-gnm-violet hover:scale-105 transition-all shadow-xl"
            >
              {{ t('about_short.cta') }}
            </NuxtLink>
            
            <!-- User proof snippet -->
            <div class="flex items-center gap-4">
              <div class="flex -space-x-4">
                <div v-for="i in 3" :key="i" class="w-12 h-12 rounded-full border-4 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                  <UIcon name="i-lucide-user" class="w-6 h-6 text-slate-300" />
                </div>
              </div>
              <div class="text-sm font-black text-slate-400">
                <span class="text-slate-950">150+</span> {{ t('about_short.trust_text', 'Partenaires satisfaits') }}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Stats Grid (Asymmetric) -->
        <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div 
            v-for="(stat, index) in stats" 
            :key="stat.label"
            :class="[
              'p-10 rounded-2xl glass-panel flex flex-col items-center text-center group hover:-translate-y-2 transition-all animate-reveal-up',
              index === 0 ? 'sm:col-span-2 bg-slate-50 border-slate-100' : 'bg-white'
            ]"
            :style="{ animationDelay: `${0.3 + (index * 0.1)}s` }"
          >
            <div class="w-16 h-16 rounded-xl bg-white flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gnm-violet group-hover:text-white transition-all duration-500 shadow-lg border border-slate-100">
              <UIcon :name="stat.icon" class="w-8 h-8 text-gnm-violet group-hover:text-inherit" />
            </div>
            <div class="text-6xl font-black text-slate-950 mb-2 tracking-tighter">{{ stat.value }}</div>
            <div class="text-xs font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-950 transition-colors">{{ stat.label }}</div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

