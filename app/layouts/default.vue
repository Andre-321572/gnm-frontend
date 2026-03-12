<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'

const { t } = useI18n()
const localePath = useLocalePath()
const { y } = useWindowScroll()

const isScrolled = computed(() => y.value > 20)

const items = computed(() => [{
  label: t('nav.home'),
  to: localePath('/')
}, {
  label: t('nav.about'),
  to: localePath('/about')
}, {
  label: t('nav.blog'),
  to: localePath('/blog')
}, {
  label: t('nav.contact'),
  to: localePath('/contact')
}])
</script>

<template>
  <UApp class="bg-white">
    <!-- Premium Header (Dynamic Glassmorphism) -->
    <UHeader 
      :class="[
        'transition-all duration-300',
        isScrolled ? 'backdrop-blur-3xl bg-white/85 shadow-sm border-b border-slate-100 pt-6 pb-6' : 'bg-transparent border-transparent pt-10 pb-16'
      ]"
      :ui="{ 
        root: 'sticky top-0 z-[100]',
        container: 'w-full max-w-[1800px] mx-auto px-8 lg:px-16'
      }"
    >
      <template #left>
        <NuxtLink :to="localePath('/')" class="group transition-transform active:scale-95 flex items-center">
          <img src="/Logo GNM transparent.png" alt="GNM Logo" class="h-16 lg:h-24 w-auto object-contain" />
        </NuxtLink>
      </template>

      <template #right>
        <div class="flex items-center gap-12">
          <!-- Desktop Navigation -->
          <nav class="hidden lg:flex items-center gap-10">
            <NuxtLink 
              v-for="item in items" 
              :key="item.to" 
              :to="item.to"
              class="text-base font-medium text-slate-700 hover:text-gnm-violet transition-all relative group"
              active-class="!text-slate-950"
            >
              {{ item.label }}
              <span class="absolute -bottom-2 left-0 w-0 h-0.5 bg-gnm-violet transition-all group-hover:w-full" :class="{ '!w-full': $route.path === item.to }"></span>
            </NuxtLink>
          </nav>

          <!-- Actions -->
          <div class="hidden lg:flex items-center gap-6 border-l border-slate-200 pl-10">
            <LanguagePicker />
            <UColorModeButton />
            
          </div>
          
          <UHeaderToggle class="lg:hidden" />
        </div>
      </template>

      <template #body>
        <div class="p-12 bg-white h-screen overflow-y-auto relative">
          <!-- Architectural Background for Mobile Menu (Light) -->
          <div class="absolute inset-0 pointer-events-none opacity-[0.4] z-0">
             <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.slate.200)_1px,transparent_1px)] [background-size:40px_40px]" />
          </div>
          <div class="glow-orb top-[-10%] right-[-10%] w-[400px] h-[400px] bg-gnm-violet/5 blur-[100px]" />

          <div class="flex flex-col gap-10 relative z-10 pt-10">
            <NuxtLink 
              v-for="item in items" 
              :key="item.to" 
              :to="item.to"
              class="text-5xl font-black uppercase tracking-tighter text-slate-300 hover:text-slate-950 transition-all transform hover:translate-x-4"
              active-class="!text-slate-950 !translate-x-4"
            >
              {{ item.label }}
            </NuxtLink>
            
            <div class="mt-20 pt-12 border-t border-slate-100 space-y-12">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Core Language</span>
                <LanguagePicker />
              </div>
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Vision Mode</span>
                <UColorModeButton />
              </div>
            </div>
          </div>
        </div>
      </template>
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <!-- Global Footer (Inspired by Reference) -->
    <footer class="bg-slate-800 text-slate-300 relative z-20 overflow-hidden">
      <!-- Glow effect for premium feel -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-gnm-violet/10 blur-[100px] rounded-full pointer-events-none" />
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-gnm-blue/10 blur-[100px] rounded-full pointer-events-none" />

      <div class="container mx-auto px-6 pt-20 pb-16 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <!-- Column 1: Logo & About -->
          <div class="space-y-6">
            <div class="relative inline-flex items-center justify-center mb-8 -ml-6 group">
              <!-- Radial Glow Effect (Halo) -->
              <div class="absolute inset-0 bg-white/50 blur-3xl rounded-full scale-[2.5] pointer-events-none" />
              <div class="absolute inset-0 bg-white/80 blur-xl rounded-full scale-[1.3] pointer-events-none" />
              
              <!-- Original Color Logo -->
              <img src="/Logo GNM transparent.png" alt="GNM Logo" class="h-20 w-auto relative z-10 transition-transform duration-500 group-hover:scale-110 object-contain" />
            </div>
            <p class="text-sm leading-relaxed text-slate-400 font-medium font-sans">
              Un réseau d'experts technologiques sur toute l'Afrique de l'Ouest oeuvrant pour votre satisfaction.
            </p>
            <div class="flex items-center gap-2">
              <div class="relative group w-full max-w-xs flex">
                <input type="email" placeholder="Email" class="bg-white text-slate-900 px-4 py-3 rounded-l-lg outline-none w-full text-sm font-semibold" />
                <button class="bg-gnm-violet hover:bg-gnm-blue transition-colors text-white px-5 rounded-r-lg flex items-center justify-center">
                   <UIcon name="i-lucide-arrow-right" class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <!-- Column 2: Liens Rapides -->
          <div class="lg:pl-8">
            <h4 class="text-white font-black uppercase tracking-widest text-sm mb-6">Liens rapides</h4>
            <ul class="space-y-4 text-sm font-medium text-slate-400">
              <li><NuxtLink :to="localePath('/about')" class="hover:text-white transition-colors flex items-center gap-2"><div class="w-1 h-1 rounded-full bg-gnm-violet"></div> À propos</NuxtLink></li>
              <li><NuxtLink :to="localePath('/services')" class="hover:text-white transition-colors flex items-center gap-2"><div class="w-1 h-1 rounded-full bg-gnm-violet"></div> Services</NuxtLink></li>
              <li><NuxtLink :to="localePath('/blog')" class="hover:text-white transition-colors flex items-center gap-2"><div class="w-1 h-1 rounded-full bg-gnm-violet"></div> Blog</NuxtLink></li>
              <li><NuxtLink :to="localePath('/contact')" class="hover:text-white transition-colors flex items-center gap-2"><div class="w-1 h-1 rounded-full bg-gnm-violet"></div> Contact</NuxtLink></li>
            </ul>
          </div>

          <!-- Column 3: Contact -->
          <div>
            <h4 class="text-white font-black uppercase tracking-widest text-sm mb-6">Contact</h4>
            <ul class="space-y-5 text-sm font-medium text-slate-400">
              <li class="flex items-start gap-3">
                <UIcon name="i-lucide-map-pin" class="w-5 h-5 text-gnm-violet flex-shrink-0 mt-0.5" />
                <span class="leading-relaxed">Bd de Haho, Hedzranawoe à côté de l’agence de la Banque BIA, <br>Lomé–Togo</span>
              </li>
              <li class="flex items-center gap-3">
                <UIcon name="i-lucide-phone" class="w-5 h-5 text-gnm-violet flex-shrink-0" />
                <span class="font-bold text-white tracking-widest">+228 91 06 70 01</span>
              </li>
              <li class="flex items-center gap-3 w-full truncate">
                <UIcon name="i-lucide-mail" class="w-5 h-5 text-gnm-violet flex-shrink-0" />
                <span class="truncate">contact@gnm.com.tg</span>
              </li>
            </ul>
          </div>

          <!-- Column 4: Heures d'ouvertures -->
          <div>
            <h4 class="text-white font-black uppercase tracking-widest text-sm mb-6">Heures d'ouvertures</h4>
            <ul class="space-y-4 text-sm font-medium text-slate-400">
              <li class="flex flex-col gap-1">
                <span class="text-white">Lun-Vend :</span>
                <span>08h00 - 12h30<br>14h30 - 18h00</span>
              </li>
              <li class="pt-2 border-t border-slate-700/50 mt-2">
                <span class="text-gnm-yellow font-bold">Fermé</span> les weekends et jours fériés
              </li>
            </ul>
          </div>

        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-slate-700/50 bg-slate-900/50 relative z-10">
        <div class="container mx-auto px-6 py-5">
          <div class="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs font-black uppercase tracking-widest text-slate-500 text-center">
            <span>© Copyright GNM {{ new Date().getFullYear() }}. Tous droits réservés</span>
            <span class="hidden md:inline text-slate-700">|</span>
            <span>Développé par <a href="https://neostart.tech" target="_blank" rel="noopener" class="text-white hover:text-gnm-violet transition-colors">Neo Start Technology</a></span>
          </div>
        </div>
      </div>
    </footer>
  </UApp>
</template>

