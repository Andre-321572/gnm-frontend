<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: "Expertise Technologique | GNM Africa",
  description: "Découvrez nos solutions d'ingénierie informatique de pointe : infrastructure, impression, agriculture 4.0 et énergies renouvelables."
})

const poles = computed(() => [
  {
    id: 'infra',
    title: t('services.p1.title'),
    desc: t('services.p1.desc'),
    details: [
      "Conception et déploiement d'architectures réseau haute disponibilité (High-Availability).",
      "Sécurisation des périmètres digitaux et audits de vulnérabilité.",
      "Optimisation des centres de données et solutions de virtualisation avancées.",
      "Monitoring 24/7 et maintenance corrective proactive."
    ],
    icon: 'i-lucide-monitor-speaker',
    color: 'gnm-violet',
    blueprint: 'Matrix-Infra-Module'
  },
  {
    id: 'print',
    title: t('services.p2.title'),
    desc: t('services.p2.desc'),
    details: [
      "Gestion centralisée des parcs d'impression multi-constructeurs (MPS).",
      "Solutions de dématérialisation et archivage électronique sécurisé.",
      "Contrats de maintenance préventive et fourniture de consommables agrées.",
      "Audit de coûts et optimisation de la consommation papier/toner."
    ],
    icon: 'i-lucide-network',
    color: 'gnm-blue',
    blueprint: 'D-Print-Architecture'
  },
  {
    id: 'agri',
    title: t('services.p3.title'),
    desc: t('services.p3.desc'),
    details: [
      "Drones de surveillance multispectrale pour l'indice de végétation.",
      "Cartographie de précision et modélisation 3D des terrains.",
      "Capteurs IoT pour le monitoring des sols et de l'irrigation.",
      "Analyse de données par IA pour l'optimisation des récoltes."
    ],
    icon: 'i-lucide-drone',
    color: 'gnm-yellow',
    blueprint: 'Agro4.0-Control-Unit'
  },
  {
    id: 'industry',
    title: t('services.p4.title'),
    desc: t('services.p4.desc'),
    details: [
      "Solutions d'énergie solaire hybride pour sites isolés.",
      "Systèmes de monétique d'entreprise et contrôle d'accès biométrique.",
      "Ingénierie BTP spécialisée dans les data centers et bureaux IT.",
      "Management de projets industriels complexes et smart-grid."
    ],
    icon: 'i-lucide-zap',
    color: 'white',
    blueprint: 'Energy-Node-Control'
  }
])
</script>

<template>
  <div class="bg-white min-h-screen">
    <!-- Hero Architecture (Light) -->
    <section class="relative pt-64 pb-24 overflow-hidden">
      <!-- Ambient Backglow (Light) -->
      <div class="glow-orb top-[-10%] right-[-10%] w-[1000px] h-[600px] bg-gnm-violet/5 animate-glow-pulse" />
      <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
      
      <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-5xl animate-reveal-up">
          <span class="text-xs font-black uppercase tracking-[0.5em] text-gnm-violet mb-8 block italic">High-Precision Logistics</span>
          <h1 class="text-4xl sm:text-5xl lg:text-7xl font-black text-slate-950 leading-[0.9] tracking-tighter uppercase mb-8 italic">
            NOS PÔLES D'<br> 
            <span class="text-gradient-premium select-none italic underline decoration-slate-100 decoration-8 underline-offset-16">EXPERTISE.</span>
          </h1>
          <p class="text-base lg:text-lg text-slate-500 font-normal leading-relaxed max-w-2xl border-l-2 border-slate-100 pl-6 italic">
            {{ t('services_section.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Services Dynamic Deck (Light) -->
    <section class="pb-40 relative px-6">
      <div class="container mx-auto">
        <div class="flex flex-col gap-24 lg:gap-40">
          
          <div 
            v-for="(pole, idx) in poles" 
            :key="pole.id"
            :id="pole.id"
            class="group grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
          >
            <!-- Visual Module (Blueprint Style - Light) -->
            <div :class="['lg:col-span-6 animate-reveal-up', idx % 2 === 0 ? 'lg:order-1' : 'lg:order-2']" :style="{ animationDelay: '0.2s' }">
               <div class="relative aspect-square max-w-xl mx-auto flex items-center justify-center">
                  <!-- Holographic Circles (Light) -->
                  <div class="absolute inset-0 border border-slate-100 rounded-full animate-slow-spin [animation-duration:30s]" />
                  <div class="absolute inset-10 border border-slate-100 rounded-full animate-slow-spin [animation-duration:20s] reverse" />
                  
                  <!-- Main Visual Card (Light) -->
                  <div class="w-full h-full glass-panel border-slate-100 rounded-3xl bg-white relative overflow-hidden flex flex-col items-center justify-center group-hover:border-gnm-violet/30 transition-colors duration-1000 shadow-xl shadow-slate-200/30">
                     <div class="absolute inset-0 bg-gradient-to-br from-gnm-violet/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                     
                     <div class="relative z-10 flex flex-col items-center">
                        <div 
                           class="w-24 h-24 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 border border-slate-100 transition-all duration-700 group-hover:scale-110 shadow-lg group-hover:shadow-gnm-violet/10 group-hover:bg-gnm-violet group-hover:text-white"
                           :style="{ color: `var(--color-${pole.color || 'gnm-violet'})` }"
                        >
                           <UIcon :name="pole.icon" class="w-12 h-12" />
                        </div>
                        <p class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mb-2 italic">Architecture Code</p>
                        <h3 class="text-xl font-black text-slate-950 uppercase tracking-widest text-center px-10 leading-tight italic">
                           {{ pole.blueprint }}
                        </h3>
                     </div>

                     <!-- Telemetry indicators decoration -->
                     <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4">
                        <div v-for="i in 3" :key="i" class="w-1 h-3 rounded-full bg-gnm-violet opacity-30 animate-glow-pulse" :style="{ animationDelay: `${i * 0.5}s`}" />
                     </div>
                  </div>
               </div>
            </div>

            <!-- Content Module (Light) -->
            <div :class="['lg:col-span-6 animate-reveal-up', idx % 2 === 0 ? 'lg:order-2' : 'lg:order-1']">
               <span class="text-xs font-black uppercase tracking-[0.4em] text-gnm-violet mb-8 block italic">Sector 0{{ idx + 1 }} // ACTIVE</span>
               <h2 class="text-5xl lg:text-7xl font-black text-slate-950 leading-tight uppercase tracking-tighter mb-10 group-hover:text-gradient-premium transition-colors duration-500 italic">
                  {{ pole.title }}
               </h2>
               <p class="text-lg lg:text-xl text-slate-500 font-light leading-relaxed mb-12 italic border-l-2 border-slate-100 pl-8">
                  {{ pole.desc }}
               </p>

               <!-- Details Matrix (Light) -->
               <div class="space-y-6">
                  <div v-for="detail in pole.details" :key="detail" class="flex items-start gap-6 group/item">
                     <div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover/item:bg-gnm-violet group-hover:scale-110 transition-all">
                        <UIcon name="i-lucide-check-circle-2" class="w-5 h-5 text-gnm-violet group-hover/item:text-white" />
                     </div>
                     <p class="text-sm font-black text-slate-500 group-hover/item:text-slate-950 transition-colors py-2 uppercase tracking-wide italic">{{ detail }}</p>
                  </div>
               </div>
               
               <!-- Action (Light) -->
               <div class="mt-16">
                  <NuxtLink 
                    :to="localePath('/contact')"
                    class="inline-flex items-center gap-6 px-10 py-5 bg-slate-950 text-white font-black rounded-2xl hover:bg-gnm-violet hover:scale-105 transition-all uppercase text-[10px] tracking-[0.3em] overflow-hidden group/btn relative shadow-xl shadow-slate-950/20"
                  >
                     <span class="relative z-10 italic">{{ t('hero.cta_project') }}</span>
                     <UIcon name="i-lucide-rocket" class="w-5 h-5 relative z-10 transition-transform group-hover/btn:translate-y-[-2px]" />
                  </NuxtLink>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>

    <!-- Final High-End CTA integration -->
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>
