<script setup lang="ts">
const poles = [
  {
    bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'PÔLE RÉSEAUX & CYBERSÉCURITÉ',
    items: [
      { name: 'Infrastructure', text: 'Conception, déploiement et maintenance de réseaux filaires et sans fil (Cisco, MikroTik).' },
      { name: 'Protection', text: 'Installation de systèmes de haute sécurité pour la protection des données et des accès physiques (biométrie).' },
      { name: 'Télécoms', text: 'Équipements de communication avancés et solutions de visioconférence.' }
    ]
  },
  {
    bgImage: 'https://images.unsplash.com/photo-1579820010410-c10411aaaa88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'PÔLE INNOVATION : AGRICULTURE INTELLIGENTE (DRONES)',
    items: [
      { name: 'Expertise Drone', text: 'Promotion et intégration de technologies de drones pour le monitoring agricole, la cartographie et la gestion de précision.' },
      { name: 'Modernisation', text: 'Accompagnement des acteurs du monde rural vers l\'agriculture 4.0.' }
    ]
  },
  {
    bgImage: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'PÔLE BTP, INDUSTRIE, ENERGIE & AUTRES',
    items: [
      { name: 'BTP & Industrie', text: 'Fourniture de matériels industriels, réalisation de travaux publics (BTP) et travaux d\'électricité générale.' },
      { name: 'Aménagement', text: 'Fourniture de mobiliers de bureau modernes et ergonomiques.' },
      { name: 'Solutions Solaires', text: 'Conception et installation d\'infrastructures solaires et systèmes photovoltaïques autonomes.' },
      { name: 'Monétique', text: 'Fourniture de compteuses de billets et solutions de gestion de flux financiers.' },
      { name: 'Services Techniques', text: 'Maintenance préventive / corrective, intégration logicielle et travaux d\'électricité générale.' },
      { name: 'Représentation commerciale', text: 'Nous agissons en tant qu\'agent officiel et représentant pour des marques internationales et des fabricants d\'équipements industriels.' }
    ]
  }
]
</script>

<template>
  <section class="max-w-full overflow-hidden flex flex-col bg-white mt-12 lg:mt-24">
    <!-- Header banner in solid Orange as requested -->
    <div class="bg-[#F08000] py-6 px-6 lg:px-12 text-white shadow-md relative z-20">
      <div class="container mx-auto">
        <h2 class="text-3xl lg:text-4xl xl:text-5xl font-black uppercase tracking-tight mb-1">
          Nos Domaines D'expertise
        </h2>
        <h3 class="text-sm lg:text-lg font-bold uppercase tracking-widest text-white/90">
          Our Areas Of Expertise
        </h3>
      </div>
    </div>

    <!-- 3 Columns Layout (Matches the Flyer perfectly) -->
    <div class="flex flex-col lg:flex-row w-full mb-20 lg:mb-0">
      
      <!-- Dynamic Columns -->
      <div 
        v-for="(pole, index) in poles" 
        :key="index"
        class="relative w-full lg:w-1/3 p-4 lg:p-8 min-h-[500px] flex"
      >
        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
          <img :src="pole.bgImage" alt="Background Section" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-slate-900/10"></div>
        </div>

        <!-- Translucent White Content Card -->
        <div class="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-6 lg:p-8 shadow-2xl h-fit w-full 
                    transition-transform duration-500 hover:-translate-y-1 hover:bg-white border border-white">
          
          <h4 class="text-lg lg:text-xl font-black uppercase text-purple-900 mb-6 pb-4 border-b border-slate-200">
            {{ pole.title }}
          </h4>

          <div class="space-y-4">
            <!-- Bullet Items -->
            <div v-for="(item, idx) in pole.items" :key="idx" class="text-sm lg:text-[15px] leading-relaxed text-slate-600">
              <strong class="text-[#F08000] font-black tracking-wide">{{ item.name }}</strong>
              <strong class="text-[#F08000] font-extrabold mx-1">:</strong>
              <span class="font-medium text-slate-700">{{ item.text }}</span>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  </section>
</template>
