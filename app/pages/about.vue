<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from "vue"
import AOS from "aos"
import "aos/dist/aos.css"

const { t } = useI18n()

// SEO
useSeoMeta({
  title: t('about.seo.title') || 'GNM - À propos | GÉNÉRATION NOUVEAUX MANAGERS',
  description: t('about.seo.desc') || 'Découvrez GNM, intégrateur de solutions technologiques et distributeur agréé HP, Canon, Cisco, MikroTik au Togo. Plus de 5 ans d\'expertise en IT.',
  ogTitle: 'GNM - Notre entreprise | GÉNÉRATION NOUVEAUX MANAGERS',
  ogDescription: 'Intégrateur de solutions technologiques de pointe et partenaire stratégique des entreprises en Afrique.',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

// Types
interface AccordionItem {
  title: string
  text: string
  svg: string
}

// Données accordéon
const items = ref<AccordionItem[]>([
  {
    title: "Plus qu'une société IT",
    text: "Depuis plus de 5 ans, GNM accompagne les institutions togolaises et africaines dans les défis complexes de l'ère numérique. Nous nous positionnons comme le partenaire stratégique des entreprises en quête de performance digitale.",
    svg: `<svg viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-[#6c3ee8]" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  },
  {
    title: "Notre Mission",
    text: "Garantir à nos partenaires professionnels l'accès à des solutions technologiques authentiques et performantes. En tant qu'intégrateur de solutions de pointe, nous motorisons la croissance de nos clients avec une rigueur absolue.",
    svg: `<svg viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-[#6c3ee8]" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`
  },
  {
    title: "Notre Vision",
    text: "Devenir le catalyseur de la transformation numérique en Afrique, en nous imposant comme la référence incontournable au Togo et sur le continent pour l'ingénierie IT et les solutions innovantes.",
    svg: `<svg viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-[#6c3ee8]" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`
  },
  {
    title: "Nos Valeurs",
    text: "Disponibilité critique 24/7, authenticité garantie des équipements, performance et compétitivité. Une présence constante pour garantir la continuité de vos opérations.",
    svg: `<svg viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-[#6c3ee8]" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  }
])

const active = ref<number | null>(null)

const toggle = (index: number) => {
  active.value = active.value === index ? null : index
}

const whyChooseUs = ref([
  {
    title: "Authenticité Garantie",
    description: "Partenariats officiels avec les leaders mondiaux (HP, Canon, Cisco, MikroTik) éliminant tout risque de contrefaçon et garantissant la traçabilité des équipements.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-2 7-2 2.5 0 4.5 1 7 2a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`
  },
  {
    title: "Disponibilité Critique 24/7",
    description: "Un support technique permanent indispensable pour minimiser les interruptions de service et garantir la continuité de vos opérations.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
  },
  {
    title: "Expertise Multidisciplinaire",
    description: "Une capacité unique à gérer l'informatique, les réseaux, la cybersécurité et l'innovation technologique sous un seul toit.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>`
  },
  {
    title: "Performance & Prix Compétitifs",
    description: "Des chaînes d'approvisionnement optimisées pour offrir des produits de classe mondiale à des tarifs adaptés au marché africain.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`
  }
])

// Domaines d'expertise
const expertiseAreas = ref([
  {
    title: "Solutions Informatiques & Serveurs",
    description: "Fourniture d'ordinateurs (laptops/desktops), serveurs critiques, imprimantes, scanners, photocopieurs et consommables authentiques (HP, Canon).",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><rect x="2" y="4" width="14" height="10" rx="1" ry="1" /><line x1="9" y1="14" x2="9" y2="18" /><line x1="5" y1="18" x2="13" y2="18" /><rect x="17" y="4" width="5" height="14" rx="1" ry="1" /><line x1="17" y1="8" x2="22" y2="8" /><line x1="17" y1="12" x2="22" y2="12" /><line x1="19" y1="15" x2="19.01" y2="15" /><line x1="20.5" y1="15" x2="20.51" y2="15" /></svg>`
  },
  {
    title: "Réseaux & Cybersécurité",
    description: "Conception, déploiement et maintenance de réseaux filaires et sans fil (Cisco, MikroTik). Installation de systèmes de haute sécurité et biométrie.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="4" rx="1" ry="1" /><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>`
  },
  {
    title: "Agriculture Intelligente (Drones)",
    description: "Promotion et intégration de technologies de drones pour le monitoring agricole, la cartographie et la gestion de précision. Accompagnement vers l'agriculture 4.0.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><rect x="10" y="10" width="4" height="4" rx="1" ry="1" /><line x1="5" y1="6" x2="10" y2="10" /><line x1="19" y1="6" x2="14" y2="10" /><line x1="5" y1="18" x2="10" y2="14" /><line x1="19" y1="18" x2="14" y2="14" /><line x1="2" y1="6" x2="8" y2="6" /><line x1="16" y1="6" x2="22" y2="6" /><line x1="2" y1="18" x2="8" y2="18" /><line x1="16" y1="18" x2="22" y2="18" /><circle cx="5" cy="6" r="1" fill="currentColor"/><circle cx="19" cy="6" r="1" fill="currentColor"/><circle cx="5" cy="18" r="1" fill="currentColor"/><circle cx="19" cy="18" r="1" fill="currentColor"/></svg>`
  },
  {
    title: "BTP, Industrie, Énergie & Autres",
    description: "Fourniture de matériels industriels, solutions solaires, mobiliers de bureau, travaux d'électricité générale et représentation commerciale.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8 text-[#6c3ee8]"><path d="M2 22h20M4 22V6l6-4 6 4v2l6-2v16M10 22V10h6v12"/><rect x="6" y="10" width="2" height="2"/><rect x="6" y="14" width="2" height="2"/><rect x="18" y="10" width="2" height="2"/><rect x="18" y="14" width="2" height="2"/></svg>`
  }
])

// Partenaires (basé sur le PDF)
const partenaires = ref([
  "/img/hp-logo.png",
  "/img/canon-logo.png",
  "/img/mikrotik-logo.png",
  "/img/toshiba-logo.png",
  "/img/dell.png"
])

// Défilement automatique des logos
const scrollContainer = ref<HTMLElement | null>(null)
let scrollInterval: ReturnType<typeof setInterval> | null = null
const scrollSpeed = 1

const startAutoScroll = () => {
  if (!scrollContainer.value) return
  
  scrollInterval = setInterval(() => {
    if (!scrollContainer.value) return
    
    const container = scrollContainer.value
    const maxScroll = container.scrollWidth - container.clientWidth
    
    if (container.scrollLeft >= maxScroll / 2) {
      container.scrollLeft = 0
    } else {
      container.scrollLeft += scrollSpeed
    }
  }, 20)
}

const pauseScroll = () => {
  if (scrollInterval) {
    clearInterval(scrollInterval)
    scrollInterval = null
  }
}

const resumeScroll = () => {
  startAutoScroll()
}

const scrollToPourquoi = () => {
  const section = document.getElementById('why-choose-us')
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100
  })
  
  setTimeout(() => {
    startAutoScroll()
  }, 500)
})

onUnmounted(() => {
  if (scrollInterval) {
    clearInterval(scrollInterval)
  }
})
</script>

<template>
  <main class="bg-white text-slate-800">
    <!-- Breadcrumb -->
    <Breadcrumb 
      title="À propos"
      description="Distributeur agréé et intégrateur de solutions technologiques de pointe au Togo"
    />

    <!-- ============================================= -->
    <!-- SECTION 1 : PROFIL ENTREPRISE                 -->
    <!-- ============================================= -->
    <section class="max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-16 md:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Texte -->
        <div data-aos="fade-right">
          <span class="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#6c3ee8] mb-4">
            — CORPORATE PROFILE
          </span>
          
          <h1 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            GÉNÉRATION <br>NOUVEAUX MANAGERS
          </h1>
          
          <div class="border-l-4 border-[#6c3ee8] pl-6 mb-8">
            <p class="text-lg italic text-slate-600">
              "We are unshakable in business"
            </p>
          </div>

          <div class="space-y-5 text-slate-600 leading-relaxed">
            <p>
              <strong class="text-slate-900">Basée à Lomé (Togo), GÉNÉRATION NOUVEAUX MANAGERS (GNM)</strong> est un intégrateur de solutions technologiques de pointe et un distributeur de référence d'équipements informatiques certifiés.
            </p>
            
            <p>
              Forts de <strong class="text-slate-900">plus de cinq ans d'expertise</strong>, nous nous positionnons comme le partenaire stratégique des entreprises et institutions en quête de performance numérique.
            </p>
            
            <p>
              En tant que <strong class="text-slate-900">distributeur agréé des leaders mondiaux</strong> (HP, Canon, Cisco, MikroTik), GNM garantit l'authenticité et la traçabilité de chaque équipement. Nous opérons avec une rigueur absolue, motorisant la croissance de nos clients grâce à des solutions robustes et une assistance technique de proximité.
            </p>
          </div>

          <!-- Badge représentant officiel MikroTik -->
          <div class="mt-8 inline-flex items-center gap-3 bg-slate-100 px-5 py-3 rounded-lg">
            <span class="w-2 h-2 bg-[#6c3ee8] rounded-full"></span>
            <span class="text-sm font-semibold uppercase tracking-wider text-slate-700">
              Représentant officiel de MikroTik au Togo
            </span>
          </div>
        </div>

        <!-- Image -->
        <div data-aos="fade-left" class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-[#6c3ee8]/20 to-[#1a6ef5]/20 rounded-3xl blur-2xl"></div>
          <div class="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/about_identity.jpg" 
              alt="GNM - Équipe et solutions IT"
              class="w-full h-auto object-cover"
            />
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/70 to-transparent p-6">
              <p class="text-white text-sm font-medium">IT Engineering & Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================= -->
    <!-- SECTION 2 : VISION MISSION VALEURS            -->
    <!-- ============================================= -->
    <section class="w-full bg-slate-50 py-20 overflow-hidden">
      <div class="max-w-7xl mx-auto grid lg:grid-cols-3 items-stretch">
        <!-- LEFT IMAGE (Mission/Vision) -->
        <div class="relative min-h-[520px] h-full">
          <img
            src="/about_hero_bg.png"
            class="absolute inset-0 w-full h-full object-cover"
            alt="GNM Mission et Vision"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50"></div>

          <div class="relative z-10 text-white p-10 flex flex-col justify-center h-full">
            <div class="mb-6">
              <div class="w-12 h-12 bg-[#6c3ee8] rounded-xl flex items-center justify-center">
                 <UIcon name="i-lucide-rocket" class="w-8 h-8 text-white" />
              </div>
            </div>

            <h3 class="text-3xl font-bold mb-4">IT Engineering & Solutions</h3>
            <div class="w-16 h-1 bg-[#6c3ee8] mb-6"></div>

            <p class="text-white/80 mb-8 max-w-sm leading-relaxed">
              Nous construisons le pont stratégique entre les leaders technologiques mondiaux et les entreprises du marché africain.
            </p>

            <button
              class="bg-[#6c3ee8] hover:bg-[#5a32c9] text-white px-8 py-3 w-fit font-semibold tracking-wider transition-colors rounded-lg flex items-center gap-2"
              @click="scrollToPourquoi"
            >
              <span>EN SAVOIR PLUS</span>
              <UIcon name="i-lucide-arrow-right" class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- CENTER : ACCORDÉON (CE QUE NOUS FAISONS) -->
        <div class="bg-white p-8 md:p-12">
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-[#6c3ee8] mb-3 block">
            — NOTRE IDENTITÉ
          </span>
          
          <h3 class="text-3xl font-bold text-slate-900 mb-4">CE QUE NOUS FAISONS</h3>

          <p class="text-slate-500 mb-8 leading-relaxed">
            GNM s'impose comme l'intégrateur de solutions technologiques de pointe et le partenaire stratégique des institutions en quête de performance numérique.
          </p>

          <div class="space-y-4">
            <div v-for="(item, index) in items" :key="index" class="border border-slate-200 rounded-lg overflow-hidden">
              <div
                @click="toggle(index)"
                class="flex justify-between items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <div class="flex items-center gap-3">
                  <div v-html="item.svg"></div>
                  <span class="font-semibold text-slate-800">{{ item.title }}</span>
                </div>

                <div
                  class="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm"
                  :class="active === index ? 'bg-[#6c3ee8]' : 'bg-slate-300'"
                >
                  {{ active === index ? '−' : '+' }}
                </div>
              </div>

              <transition
                enter-active-class="transition-all duration-300"
                enter-from-class="max-h-0 opacity-0"
                enter-to-class="max-h-40 opacity-100"
                leave-active-class="transition-all duration-300"
                leave-from-class="max-h-40 opacity-100"
                leave-to-class="max-h-0 opacity-0"
              >
                <div
                  v-if="active === index"
                  class="px-4 pb-4 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3"
                >
                  {{ item.text }}
                </div>
              </transition>
            </div>
          </div>
        </div>

        <!-- RIGHT : POURQUOI NOUS CHOISIR -->
        <div class="bg-[#080c18] p-8 md:p-12 text-white">
          <p class="text-white/50 text-sm mb-2 tracking-wider">— WHY CHOOSE US</p>

          <h3 class="text-3xl font-bold mb-10 leading-snug">
            POURQUOI<br>
            <span class="text-[#6c3ee8]">NOUS CHOISIR ?</span>
          </h3>

          <ul class="space-y-6">
            <li class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-[#6c3ee8]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <UIcon name="i-lucide-check" class="w-3 h-3 text-white" />
              </div>
              <p class="text-white/80 text-sm leading-relaxed">
                <strong class="text-white">Authenticité Garantie :</strong> Partenariats officiels avec les leaders mondiaux éliminant tout risque de contrefaçon.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-[#6c3ee8]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <UIcon name="i-lucide-check" class="w-3 h-3 text-white" />
              </div>
              <p class="text-white/80 text-sm leading-relaxed">
                <strong class="text-white">Disponibilité 24/7 :</strong> Support technique permanent pour minimiser vos interruptions de service.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-[#6c3ee8]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <UIcon name="i-lucide-check" class="w-3 h-3 text-white" />
              </div>
              <p class="text-white/80 text-sm leading-relaxed">
                <strong class="text-white">Expertise Multidisciplinaire :</strong> Capacité unique à gérer IT, réseaux, cybersécurité et innovation.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-[#6c3ee8]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <UIcon name="i-lucide-check" class="w-3 h-3 text-white" />
              </div>
              <p class="text-white/80 text-sm leading-relaxed">
                <strong class="text-white">Prix Compétitifs :</strong> Chaînes d'approvisionnement optimisées pour des tarifs adaptés au marché africain.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-[#6c3ee8]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <UIcon name="i-lucide-check" class="w-3 h-3 text-white" />
              </div>
              <p class="text-white/80 text-sm leading-relaxed">
                <strong class="text-white">Représentant officiel MikroTik</strong> au Togo.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============================================= -->
    <!-- SECTION 3 : DOMAINES D'EXPERTISE              -->
    <!-- ============================================= -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16" data-aos="fade-up">
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-[#6c3ee8] mb-3 block">
            — NOS DOMAINES D'EXPERTISE
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            OUR AREAS OF EXPERTISE
          </h2>
          <div class="w-24 h-1 bg-[#6c3ee8] mx-auto"></div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(area, index) in expertiseAreas" :key="index" 
               class="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-xl transition-shadow"
               :data-aos="'fade-up'" :data-aos-delay="index * 100">
            <div class="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
              <div v-html="area.svg"></div>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ area.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ area.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================= -->
    <!-- SECTION 4 : POURQUOI NOUS CHOISIR (détaillé)  -->
    <!-- ============================================= -->
    <section id="why-choose-us" class="bg-slate-50 py-20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16" data-aos="fade-up">
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-[#6c3ee8] mb-3 block">
            — WHY CHOOSE US
          </span>
          <h2 class="text-4xl font-bold text-slate-900 mb-4">
            Pourquoi confier votre IT à GNM?
          </h2>
          <p class="text-slate-500 max-w-2xl mx-auto">
            Nous ne vendons pas seulement du matériel, nous construisons des relations de confiance basées sur des résultats mesurables.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <div v-for="(item, index) in whyChooseUs" :key="index" 
               class="bg-white rounded-xl p-8 border border-slate-200 hover:shadow-xl transition-shadow"
               :data-aos="'fade-up'" :data-aos-delay="index * 100">
            <div class="flex items-start gap-5">
              <div class="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <div v-html="item.svg"></div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 mb-2">{{ item.title }}</h3>
                <p class="text-slate-500 leading-relaxed">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Badge supplémentaire : représentant officiel -->
        <div class="mt-12 text-center" data-aos="fade-up">
          <div class="inline-flex items-center gap-3 bg-white border border-slate-200 px-6 py-4 rounded-full">
            <span class="w-3 h-3 bg-[#6c3ee8] rounded-full animate-pulse"></span>
            <span class="font-semibold text-slate-700">Représentant officiel de MikroTik au Togo</span>
            <span class="text-sm text-slate-400">|</span>
            <span class="text-sm text-slate-500">TOSHIBA · DELL · HP · Canon · Cisco</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================= -->
    <!-- SECTION 5 : PARTENAIRES                       -->
    <!-- ============================================= -->
    <section class="py-20 overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-[#6c3ee8] mb-3 block">
          — NOS PARTENAIRES
        </span>
        <h2 class="text-4xl font-bold text-slate-900 mb-4">
          Ils nous font confiance
        </h2>
        <p class="text-slate-500 mb-12 max-w-2xl mx-auto">
          Nous collaborons exclusivement avec des marques de renommée internationale pour garantir l'authenticité, la traçabilité et la performance.
        </p>
        
        <!-- Carrousel logos -->
        <div class="relative w-full overflow-hidden">
          <div class="absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div class="absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div 
            class="flex gap-16 items-center overflow-x-auto scrollbar-hide"
            style="scrollbar-width: none; -ms-overflow-style: none;"
            ref="scrollContainer"
            @mouseenter="pauseScroll"
            @mouseleave="resumeScroll"
          >
            <div
              v-for="(logo, index) in [...partenaires, ...partenaires]"
              :key="index"
              class="flex-shrink-0 w-40 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
            >
              <img
                :src="logo"
                class="max-w-full max-h-full object-contain"
                :alt="'Partenaire ' + (index % partenaires.length + 1)"
              />
            </div>
          </div>
        </div>

        <!-- Mention du PDF -->
        <p class="text-xs text-slate-400 mt-8">
          * Matériels & consommables informatiques · Fournitures et mobiliers de bureau · Réseaux · Équipements électriques · Fibre optique
        </p>
      </div>
    </section>

    <!-- ============================================= -->
    <!-- SECTION 6 : CTA FINAL                         -->
    <!-- ============================================= -->
    <section class="py-20 bg-[#080c18] text-white">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">
          Prêt à construire l'avenir <span class="text-[#6c3ee8]">numérique</span> ?
        </h2>
        <p class="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
          Rejoignez les entreprises et institutions qui nous font confiance pour leur transformation digitale.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="bg-[#6c3ee8] hover:bg-[#5a32c9] text-white px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2">
            <UIcon name="i-lucide-send" class="w-5 h-5" />
            Discutons de votre projet
          </NuxtLink>
          <NuxtLink to="/services" class="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2 border border-white/20">
            <UIcon name="i-lucide-arrow-right" class="w-5 h-5" />
            Découvrir nos solutions
          </NuxtLink>
        </div>
        <p class="text-white/40 text-sm mt-8 italic">We are unshakable in business</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Animation pour AOS */
[data-aos] {
  transition-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
}
</style>