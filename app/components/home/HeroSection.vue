<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <!-- 
    Hero Section with a Yellow-to-White Gradient 
    and a stylish visual collage of IT equipment on the right.
  -->
  <section class="relative pt-16 lg:pt-20 pb-20 lg:pb-0 overflow-hidden flex items-start bg-gradient-to-br from-[#FFFBEB] via-[#FFFAEB]/60 to-white">
    
    <!-- Ambient Light Effects for the yellow theme -->
    <div class="absolute pointer-events-none inset-0 z-0 overflow-hidden">
      <!-- Top Left yellowish glow -->
      <div class="absolute -top-[20%] -left-[10%] w-[60%] h-[70%] bg-amber-200/20 blur-[120px] rounded-full"></div>
      <!-- Center white glow to smooth the gradient -->
      <div class="absolute top-[20%] left-[20%] w-[40%] h-[50%] bg-white/80 blur-[80px] rounded-full"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10 w-full flex flex-col">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        
        <!-- Left Content (Text and Buttons) -->
        <div class="lg:col-span-6 lg:pr-8 animate-reveal-up z-20 order-2 lg:order-1">
          
          <!-- H1 Title -->
          <h1 class="text-4xl lg:text-5xl xl:text-6xl font-black text-slate-950 leading-[1.1] tracking-tight mb-6 mt-8 lg:mt-0">
            Nous gérons votre IT, <br>
            pour que vous gériez <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-gnm-blue to-gnm-violet">votre entreprise.</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-base lg:text-lg text-slate-700 mb-8 leading-relaxed font-medium max-w-lg">
            Prenez en main la continuité de vos affaires avec des solutions technologiques et des infrastructures innovantes.
          </p>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4">
            <!-- Solid Blue CTA -->
            <NuxtLink 
              :to="localePath('/contact')"
              class="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors shadow-lg shadow-blue-700/20"
            >
              Consultation Gratuite
            </NuxtLink>
            
            <!-- Light/Outline CTA -->
            <NuxtLink 
              :to="localePath('/services')"
              class="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-white border border-slate-200 text-blue-700 hover:bg-slate-50 hover:border-blue-200 font-bold text-sm transition-colors shadow-sm"
            >
              Nos Matériels & Services
            </NuxtLink>
          </div>
        </div>

        <!-- Right Content (Stylish Hardware Collage 7 items) -->
        <div class="lg:col-span-6 z-10 relative animate-reveal-left order-1 lg:order-2 mb-8 lg:mb-0">
          <div class="relative w-full aspect-square md:aspect-[4/3] lg:aspect-[1.1/1] xl:aspect-[4/3] flex items-center justify-center scale-100 md:scale-105 lg:scale-110 xl:scale-125 transition-transform duration-700 mt-4 xl:mt-0">
            
            <!-- Decorative dots background -->
            <div class="absolute inset-0 bg-[radial-gradient(#EAB308_2px,transparent_2px)] [background-size:24px_24px] opacity-10 rounded-full z-0 transform rotate-12 scale-90"></div>
            
            <!-- 1. Top Left: Serveur / Réseau -->
            <div class="absolute top-[0%] left-[5%] w-[42%] h-[42%] z-10 rounded-2xl shadow-xl overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:-translate-y-4 hover:-translate-x-4">
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Serveur et équipement réseau" 
                class="w-full h-full object-cover"
              >
            </div>

            <!-- 2. Top Right: Imprimante / Copieur -->
            <div class="absolute top-[2%] right-[0%] w-[40%] h-[40%] z-20 rounded-2xl shadow-2xl overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:-translate-y-4 hover:translate-x-4">
              <img 
                src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Imprimante et Photocopieuse" 
                class="w-full h-full object-cover"
              >
            </div>

            <!-- 6. Middle-Left (Far edge): Drone Agricole -->
            <div class="absolute top-[40%] -left-[10%] w-[35%] h-[35%] z-20 rounded-2xl shadow-xl overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:-translate-x-6">
              <img 
                src="https://images.unsplash.com/photo-1579820010410-c10411aaaa88?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Drone de surveillance agricole" 
                class="w-full h-full object-cover"
              >
            </div>

            <!-- 7. Middle-Right (Far edge): Compteuse de Billets -->
            <div class="absolute top-[35%] -right-[5%] w-[38%] h-[38%] z-10 rounded-2xl shadow-lg overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:translate-x-6">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Compteuse de billets et machines financières" 
                class="w-full h-full object-cover"
              >
            </div>

            <!-- 3. Center: PC de bureau / Workstation -->
            <div class="absolute w-[52%] h-[52%] z-40 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:scale-110 group cursor-pointer">
              <!-- Overlay for premium look -->
              <div class="absolute inset-0 bg-gnm-violet/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="PC et Poste de travail" 
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              >
            </div>

            <!-- 4. Bottom Left: Tablette Tactile -->
            <div class="absolute bottom-[5%] left-[8%] w-[40%] h-[40%] z-30 rounded-2xl shadow-xl overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:translate-y-4 hover:-translate-x-4">
              <img 
                src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Tablette tactile iPad" 
                class="w-full h-full object-cover"
              >
            </div>

            <!-- 5. Bottom Right: Ordinateur Portable & Accessoires -->
            <div class="absolute bottom-[2%] right-[10%] w-[42%] h-[42%] z-30 rounded-2xl shadow-xl overflow-hidden border-[6px] border-white transition-transform duration-700 hover:z-50 hover:translate-y-4 hover:translate-x-4">
              <img 
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Ordinateur portable Macbook et accessoires" 
                class="w-full h-full object-cover"
              >
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>
</template>
