<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const benefits = ref([
  { title: 'Innovation Continue', desc: 'Des solutions technologiques toujours à la pointe du marché.' },
  { title: 'Équipe d\'Experts', desc: 'Ingénieurs certifiés par les plus grands acteurs mondiaux.' },
  { title: 'Accompagnement 360°', desc: 'De l\'audit initial jusqu\'au support technique de vos utilisateurs.' },
  { title: 'Sécurité Maximale', desc: 'Vos données protégées par les protocoles les plus exigeants.' }
])
</script>

<template>
  <section class="pt-24 pb-12 bg-white relative overflow-hidden">
    <div class="container mx-auto px-6 relative z-10 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        <!-- Left: Animated Image Slideshow -->
        <div class="relative animate-reveal-left order-2 lg:order-1 p-4 lg:p-8">
          <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10 border-[8px] border-white bg-slate-100">
            
            <!-- Sliding Image 1: PC Desktop -->
            <img 
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Poste de travail PC" 
              class="absolute inset-0 w-full h-full object-cover animate-fade-slide-1"
            />
            
            <!-- Sliding Image 2: Printer / Photocopier -->
            <img 
              src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Imprimante Multiservices" 
              class="absolute inset-0 w-full h-full object-cover animate-fade-slide-2"
            />
            
            <div class="absolute inset-0 bg-gnm-violet/10 mix-blend-overlay z-10 pointer-events-none"></div>
          </div>
          
          <!-- Decorative Background Elements -->
          <div class="absolute top-0 -left-4 w-full h-full bg-slate-100 rounded-2xl z-0 transform -rotate-3 scale-[0.98]"></div>
          <div class="absolute -bottom-10 -right-10 w-48 h-48 bg-gnm-yellow rounded-full blur-[70px] opacity-30 z-0"></div>
          <div class="absolute -top-10 -left-10 w-40 h-40 bg-gnm-violet rounded-full blur-[60px] opacity-20 z-0"></div>
        </div>

        <!-- Right: Content -->
        <div class="animate-reveal-right order-1 lg:order-2">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-6 font-bold text-[10px] tracking-[0.2em] uppercase text-gnm-blue shadow-sm">
            Pourquoi Nous Choisir
          </div>
          
          <h2 class="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Partenaire de votre <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-gnm-blue to-gnm-violet">Succès Numérique</span>
          </h2>
          
          <p class="text-lg text-slate-500 mb-10 leading-relaxed">
            Nous ne nous contentons pas de vous fournir des logiciels, nous construisons l'infrastructure complète de votre croissance grâce à une expertise transversale.
          </p>

          <!-- Checkmarks List -->
          <div class="space-y-6 mb-12">
            <div v-for="(benefit, index) in benefits" :key="index" class="flex items-start gap-4">
              <div class="w-6 h-6 rounded-full bg-gnm-violet/10 flex items-center justify-center flex-shrink-0 mt-1">
                <UIcon name="i-lucide-check" class="w-4 h-4 text-gnm-violet" />
              </div>
              <div>
                <h4 class="text-slate-900 font-bold mb-1">{{ benefit.title }}</h4>
                <p class="text-slate-500 text-sm leading-relaxed">{{ benefit.desc }}</p>
              </div>
            </div>
          </div>

          <!-- CTA -->
          <NuxtLink 
            :to="localePath('/contact')"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-gnm-blue transition-colors hover:shadow-xl hover:-translate-y-1"
          >
            Discuter de votre projet
            <UIcon name="i-lucide-arrow-right" class="w-5 h-5" />
          </NuxtLink>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeSlideShow1 {
  0%, 45% { opacity: 1; transform: scale(1); z-index: 2; }
  50%, 95% { opacity: 0; transform: scale(1.05); z-index: 1; }
  100% { opacity: 1; transform: scale(1); z-index: 2; }
}

@keyframes fadeSlideShow2 {
  0%, 45% { opacity: 0; transform: scale(1.05); z-index: 1; }
  50%, 95% { opacity: 1; transform: scale(1); z-index: 2; }
  100% { opacity: 0; transform: scale(1.05); z-index: 1; }
}

.animate-fade-slide-1 {
  animation: fadeSlideShow1 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-fade-slide-2 {
  animation: fadeSlideShow2 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
