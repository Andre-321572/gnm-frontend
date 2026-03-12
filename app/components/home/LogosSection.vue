<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t } = useI18n()
const store = useGNMStore()

const clients = computed(() => store.clients)
const logoErrors = ref<Record<string, boolean>>({})

// Typing Animation Logic
const titles = [
  'ILS CONSTRUISENT LEUR FUTUR AVEC GNM TECHNOLOGY.',
  'ILS ACCÉLÈRENT LEUR DÉVELOPPEMENT AVEC GNM TECHNOLOGY.',
  'ILS SÉCURISENT LEURS SYSTÈMES AVEC GNM TECHNOLOGY.',
  'ILS INNOVENT CHAQUE JOUR AVEC GNM TECHNOLOGY.'
]
const displayedTitle = ref('')
const currentTitleIndex = ref(0)
const isDeleting = ref(false)
const typingSpeed = ref(150)

const typeEffect = () => {
    const currentFullTitle = titles[currentTitleIndex.value] || ''
    
    if (isDeleting.value) {
        displayedTitle.value = currentFullTitle.substring(0, displayedTitle.value.length - 1)
        typingSpeed.value = 50
    } else {
        displayedTitle.value = currentFullTitle.substring(0, displayedTitle.value.length + 1)
        typingSpeed.value = 150
    }

    if (!isDeleting.value && displayedTitle.value === currentFullTitle) {
        isDeleting.value = true
        typingSpeed.value = 2000 // Pause at the end
    } else if (isDeleting.value && displayedTitle.value === '') {
        isDeleting.value = false
        currentTitleIndex.value = (currentTitleIndex.value + 1) % titles.length
        typingSpeed.value = 500
    }

    setTimeout(typeEffect, typingSpeed.value)
}

const handleLogoError = (name: string) => {
  logoErrors.value[name] = true
}

onMounted(async () => {
  typeEffect()
  if (store.clients.length === 0) {
    await store.fetchClients()
  }
})
</script>

<template>
  <section class="py-10 bg-white">
    <div class="container mx-auto px-6">
      
      <!-- Band Section (No rounded corners, reduced size) -->
      <div class="relative bg-slate-50/50 border-y border-slate-100 py-10 lg:py-14 overflow-hidden group">
        
        <div class="relative z-10">
          <!-- Header Grid - More compact -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div class="lg:col-span-8">
              <span class="text-[10px] font-black uppercase tracking-[0.6em] text-gnm-violet mb-3 block italic">
                NOTRE PALMARÈS DE CLIENTS
              </span>
              <h2 class="text-3xl lg:text-5xl font-black text-slate-950 leading-tight tracking-tighter uppercase italic min-h-[2.5em] lg:min-h-[1.2em]">
                <span class="text-gradient-premium relative">
                  {{ displayedTitle }}
                  <span class="cursor-blink border-r-4 border-gnm-violet ml-1"></span>
                </span>
              </h2>
            </div>
            
            <div class="lg:col-span-4 border-l-2 border-slate-200 pl-8">
              <p class="text-[10px] lg:text-xs font-black text-slate-400 uppercase tracking-[0.3em] leading-relaxed italic">
                PLUS DE 150 INSTITUTIONS NOUS FONT CONFIANCE.
              </p>
            </div>
          </div>

          <!-- Marquee Section - Reduced padding -->
          <div class="relative py-4">
            <!-- Fade masks -->
            <div class="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50/50 to-transparent z-10" />
            <div class="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50/50 to-transparent z-10" />

            <div class="marquee-wrapper overflow-hidden">
               <div class="marquee-content flex items-center gap-16 lg:gap-32 w-max animate-marquee grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 py-2">
                  <!-- Repeated items for infinite loop -->
                  <div v-for="(c, i) in [...clients, ...clients, ...clients]" :key="c.name + i" 
                       class="flex items-center justify-center min-w-[120px] lg:min-w-[200px]">
                    <img v-if="c.logo && !logoErrors[c.name + i]" 
                         :src="store.getMediaUrl(c.logo) || ''" 
                         :alt="c.name" 
                         @error="handleLogoError(c.name + i)"
                         class="h-10 lg:h-16 object-contain" />
                    <span v-else class="text-slate-900 font-black text-3xl lg:text-5xl tracking-tighter uppercase whitespace-nowrap italic px-8">
                      {{ c.name }}
                    </span>
                  </div>

                  <!-- Empty state if no clients yet -->
                  <div v-if="clients.length === 0" class="flex items-center gap-20 grayscale opacity-20">
                     <img src="/img/hp-logo.png" class="h-10 lg:h-16" alt="HP" />
                     <img src="/img/canon-logo.png" class="h-10 lg:h-16" alt="CANON" />
                     <img src="/img/mikrotik-logo.png" class="h-10 lg:h-16" alt="MIKROTIK" />
                     <img src="/img/toshiba-logo.png" class="h-10 lg:h-16" alt="TOSHIBA" />
                     <img src="/img/dell.png" class="h-10 lg:h-16" alt="DELL" />
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.33%); }
}

.animate-marquee {
  animation: marquee 40s linear infinite;
}

.marquee-content:hover {
  animation-play-state: paused;
}

.text-gradient-premium {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.cursor-blink {
  animation: blink 0.8s infinite;
}
</style>
