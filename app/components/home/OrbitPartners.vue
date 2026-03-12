<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t } = useI18n()
const localePath = useLocalePath()
const store = useGNMStore()

interface PartnerNode {
  name: string
  icon?: string
  logo?: string
  color?: string
}

onMounted(() => {
  // On ne charge plus les clients ici car ils ne sont plus affichés dans l'orbite
})

const defaultPartners: PartnerNode[] = [
  { name: 'HP', icon: 'i-simple-icons-hp', color: '#0096D6' },
  { name: 'CANON', icon: 'i-lucide-printer', color: '#CC0000' },
  { name: 'CISCO', icon: 'i-simple-icons-cisco', color: '#049FD9' },
  { name: 'DELL', icon: 'i-simple-icons-dell', color: '#007DB8' },
  { name: 'MIKROTIK', icon: 'i-lucide-router', color: '#000000' },
  { name: 'FORTINET', icon: 'i-lucide-shield-check', color: '#EE3124' },
  { name: 'TOSHIBA', icon: 'i-simple-icons-toshiba', color: '#FF0000' },
  { name: 'FUJITSU', icon: 'i-lucide-cpu', color: '#EB0012' }
]

const orbits = computed(() => {
  const uniquePartners: PartnerNode[] = [...defaultPartners]
  
  // Rayons calqués sur votre image de référence
  const config = [
    { r: 130, speed: 35, rev: false },
    { r: 240, speed: 50, rev: true },
    { r: 350, speed: 70, rev: false }
  ]

  let partnerIdx = 0
  const total = uniquePartners.length

  return config.map((cfg, orbIdx) => {
    let countOnThisOrbit = 0
    if (orbIdx === 0) countOnThisOrbit = Math.min(3, total - partnerIdx)
    else if (orbIdx === 1) countOnThisOrbit = Math.min(4, total - partnerIdx)
    else countOnThisOrbit = Math.max(0, total - partnerIdx)

    const orbitPartners = []
    for (let i = 0; i < countOnThisOrbit; i++) {
        if (partnerIdx < total) {
          const p = uniquePartners[partnerIdx]
          orbitPartners.push({ ...p, angle: (360 / countOnThisOrbit) * i })
          partnerIdx++
        }
    }
    return { ...cfg, partners: orbitPartners }
  })
})
</script>

<template>
  <section class="py-24 bg-white overflow-hidden relative border-t border-slate-50">
    <div class="container mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row items-center gap-16 min-h-[600px] lg:min-h-[800px]">

        <!-- TEXTE GAUCHE -->
        <div class="w-full lg:w-5/12 text-center lg:text-left z-20">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gnm-violet/5 border border-gnm-violet/10 mb-8 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-gnm-violet animate-pulse"></span>
            <span class="text-[10px] font-black uppercase tracking-[0.3em] text-gnm-violet italic">L'excellence en mouvement</span>
          </div>

          <h2 class="text-4xl lg:text-5xl font-black text-slate-950 leading-tight uppercase mb-8 italic tracking-tighter">
            NOTRE RÉSEAU <br>
            <span class="text-gradient-premium">DE PARTENAIRES</span><br>
            CERTIFIÉS
          </h2>

          <p class="text-lg text-slate-500 font-light leading-relaxed mb-10 italic border-l-2 border-slate-100 pl-8 max-w-sm">
             GNM Technology s'entoure des meilleurs pour garantir votre succès.
          </p>
        </div>

        <!-- ZONE D'ORBITE (Style Reference Image) -->
        <div class="w-full lg:w-7/12 relative flex items-center justify-center min-h-[550px] lg:min-h-[750px] scale-75 lg:scale-100">
           
           <div class="relative w-full h-full flex items-center justify-center orbit-master">
              
              <!-- HALO LUMINEUX CENTRAL -->
              <div class="absolute z-10 w-48 h-48 lg:w-64 lg:h-64 bg-gnm-violet/5 blur-[80px] rounded-full hub-glow"></div>

              <!-- CENTRE LOGO ( style focus) -->
              <div class="absolute z-30 w-28 h-28 lg:w-40 lg:h-40 bg-white rounded-full shadow-[0_0_50px_rgba(0,0,0,0.06)] flex items-center justify-center border border-slate-50 hub-pivot overflow-hidden">
                 <img src="/Logo GNM transparent.png" alt="GNM Logo" class="w-[85%] h-auto object-contain" />
                 <div class="absolute inset-0 border-4 border-slate-50/50 rounded-full"></div>
              </div>

              <!-- ANNEAUX EN POINTILLÉS (Dashed rings fixes) -->
              <div v-for="(orb, idx) in orbits" :key="`ring-${idx}`" 
                   class="absolute rounded-full border-2 border-dashed border-slate-200/60 pointer-events-none"
                   :style="{ 
                     width: `${orb.r * 2}px`, 
                     height: `${orb.r * 2}px`,
                     top: '50%', left: '50%', transform: 'translate(-50%, -50%)'
                   }">
              </div>

              <!-- SYSTEME D'ORBITE COMPENSÉE (Partenaires et Textes toujours horizontaux) -->
              <div v-for="(orb, idx) in orbits" :key="`orb-${idx}`" class="absolute w-0 h-0" style="top: 50%; left: 50%;">
                 
                 <!-- Wrapper qui effectue la rotation globale -->
                 <div class="absolute inset-0 animate-spin-fwd"
                      :style="{ 
                        animationDuration: `${orb.speed}s`,
                        animationDirection: orb.rev ? 'reverse' : 'normal'
                      }">
                    
                    <div v-for="p in orb.partners" :key="p.name"
                         class="absolute w-0 h-0"
                         :style="{ transform: `rotate(${p.angle}deg) translateY(-${orb.r}px) rotate(-${p.angle}deg)` }">
                       
                       <!-- Wrapper qui effectue la contre-rotation pour garder l'élément parfaitement horizontal -->
                       <div class="absolute inset-0 animate-spin-rev"
                            :style="{ 
                               animationDuration: `${orb.speed}s`,
                               animationDirection: orb.rev ? 'reverse' : 'normal'
                            }">
                          
                          <!-- Centreur du contenu -->
                          <div class="absolute pointer-events-auto flex items-center gap-3" style="transform: translate(-50%, -50%);">
                             
                             <div class="group/p relative flex items-center gap-3 whitespace-nowrap">
                                <!-- Logo Hub -->
                                <div class="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover/p:scale-110 p-2 shrink-0">
                                   <img v-if="p.logo" :src="store.getMediaUrl(p.logo) || ''" :alt="p.name" class="w-full h-full object-contain" />
                                   <UIcon v-else :name="p.icon || 'i-lucide-box'" class="w-6 h-6" :style="{ color: p.color }" />
                                </div>
         
                                <!-- Label -->
                                <span class="text-sm sm:text-lg lg:text-2xl font-black text-slate-800 tracking-tighter group-hover/p:text-gnm-violet transition-colors">
                                   {{ p.name }}
                                </span>
                             </div>

                          </div>
                          
                       </div>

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
.orbit-master {
  width: 100%;
  height: 100%;
}

@keyframes spin-fwd { 
  from { transform: rotate(0deg); } 
  to { transform: rotate(360deg); } 
}

@keyframes spin-rev { 
  from { transform: rotate(0deg); } 
  to { transform: rotate(-360deg); } 
}

.animate-spin-fwd {
  animation: spin-fwd linear infinite;
}

.animate-spin-rev {
  animation: spin-rev linear infinite;
}

.hub-glow {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse-glow 4s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.2); }
}

.text-gradient-premium {
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
