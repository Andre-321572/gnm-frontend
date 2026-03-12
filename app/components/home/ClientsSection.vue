<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t } = useI18n()
const store = useGNMStore()

// Use live clients from the API/store
const clients = computed(() => store.clients)

// Fetch from backend on mount if not already loaded
onMounted(async () => {
  if (store.clients.length === 0) {
    await store.fetchClients()
  }
})

// Colour by type/category returned from backend, fallback to a consistent colour
const getColor = (client: any) => {
  const map: Record<string, string> = {
    finance: 'gnm-violet',
    transport: 'gnm-blue',
    public: 'slate-600',
    telecom: 'gnm-yellow',
    health: 'gnm-violet',
    energy: 'gnm-yellow',
    education: 'gnm-blue',
  }
  return map[client.sector] || 'gnm-violet'
}
</script>

<template>
  <section class="py-40 bg-white relative overflow-hidden">
    <!-- Atmospheric Ambient Background (Light) -->
    <div class="glow-orb top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gnm-violet/5 animate-glow-pulse" />
    <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    
    <div class="container mx-auto px-6 relative z-10">
      <div class="max-w-4xl mb-32 animate-reveal-up">
        <span class="text-xs font-black uppercase tracking-[0.5em] text-gnm-violet block mb-8 italic">{{ t('clients_section.badge') }}</span>
        <h2 class="text-4xl sm:text-7xl lg:text-8xl font-black text-slate-950 leading-[0.85] tracking-tighter uppercase whitespace-pre-line mb-12">
          {{ t('clients_section.title') }} <br> 
          <span class="text-gradient-premium select-none italic underline decoration-slate-100 decoration-8 underline-offset-16">{{ t('clients_section.title_accent') }}</span>
        </h2>
        <p class="text-xl lg:text-2xl text-slate-500 font-light max-w-2xl leading-relaxed border-l-2 border-slate-100 pl-8 italic">
          {{ t('clients_section.description') }}
        </p>
      </div>

      <!-- High-End references grid (Light) -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 lg:gap-8">
        <div
          v-for="(client, idx) in clients"
          :key="client.name"
          class="group relative animate-reveal-up"
          :style="{ animationDelay: `${idx * 0.05}s` }"
        >
          <div class="h-full glass-panel p-8 rounded-2xl border-slate-100 hover:border-gnm-violet/30 hover:bg-slate-50 transition-all duration-500 flex flex-col items-center justify-center text-center relative overflow-hidden group/card shadow-xl shadow-slate-200/50 bg-white">
            <!-- Decorative Backglow (Light) -->
            <div class="absolute inset-0 bg-gradient-to-br from-gnm-violet/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <!-- Avatar Hub -->
            <div 
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-2xl font-black group-hover/card:scale-110 transition-transform duration-500 shadow-lg border border-slate-100 bg-white overflow-hidden"
            >
              <img v-if="client.logo" :src="store.getMediaUrl(client.logo) || ''" :alt="client.name" class="w-full h-full object-contain p-1" />
              <span v-else :style="{ color: `var(--color-${getColor(client)})` }" class="font-black text-2xl">{{ client.name?.charAt(0) }}</span>
            </div>

            <h4 class="text-sm font-black text-slate-950 uppercase tracking-widest mb-3 transition-colors group-hover/card:text-gnm-violet">{{ client.name }}</h4>
            
            <span class="text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-slate-100 text-slate-400 group-hover/card:text-slate-950 group-hover/card:border-slate-200 transition-all italic">
              {{ client.sector ? t('clients_section.sectors.' + client.sector) : client.type ?? '' }}
            </span>

            <!-- Tooltip / Detail (Light) -->
            <div class="absolute -bottom-2 group-hover/card:bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover/card:opacity-100 transition-all duration-500 pointer-events-none w-full px-4">
              <div class="p-3 bg-white/90 backdrop-blur-3xl rounded-xl border border-slate-100 text-[9px] font-black uppercase tracking-widest text-center text-slate-600 shadow-2xl leading-tight">
                {{ client.fullName }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-32 text-center animate-reveal-up" style="animation-delay: 0.6s">
        <p class="text-xs font-black uppercase tracking-[0.5em] text-slate-300 italic">
          {{ t('clients_section.bottom_note') }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>
