<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

const { t, locale } = useI18n()
const store = useGNMStore()
const config = useRuntimeConfig()

useSeoMeta({
  title: t('blog.seo.title'),
  description: t('blog.seo.desc')
})

const categories = ref<any[]>([])

onMounted(async () => {
  store.fetchArticles()
  try {
    const res = await fetch(`${config.public.apiBase}/blog-categories`)
    categories.value = await res.json()
  } catch(e) {
    console.error(e)
  }
})

const featured = computed(() => store.articles.find(a => a.is_featured) || store.articles[0])
const others = computed(() => store.articles.filter(a => !featured.value || a.id !== featured.value.id))

const formatDate = (date: string) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="bg-white min-h-screen font-black">
    <!-- Blog Header Architecture -->
    <section class="relative pt-64 pb-32 overflow-hidden">
      <!-- Background Image with Dark Overlay -->
      <div class="absolute inset-0 z-0">
        <img 
          src="/img/1560144.jpg" 
          class="w-full h-full object-cover object-center opacity-90"
          alt="Blog background"
          loading="eager"
        />
        <!-- Dark gradient overlay for text readability -->
        <div class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-800/50" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>

      <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-5xl animate-reveal-up">
          <span class="text-xs font-black uppercase tracking-[0.5em] text-gnm-yellow mb-8 block italic">{{ t('blog.header.badge') }}</span>
          <h1 class="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8 italic">
            {{ t('blog.header.title') }} <br> 
            <span class="text-white/80 select-none italic">{{ t('blog.header.title_accent') }}</span>
          </h1>
          <p class="text-base lg:text-lg text-white/70 font-normal leading-relaxed max-w-2xl border-l-2 border-white/30 pl-6 italic">
            {{ t('blog.header.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Categories Filter (Premium Floating Dock - Light) -->
    <div class="sticky top-[var(--header-height)] z-30 pointer-events-none">
      <div class="container mx-auto px-6 py-8">
        <div class="glass-panel px-8 py-4 rounded-3xl border-slate-100 bg-white/80 shadow-2xl inline-flex items-center gap-10 no-scrollbar overflow-x-auto pointer-events-auto max-w-full backdrop-blur-3xl shadow-slate-200/40">
          <button class="text-[10px] font-black uppercase tracking-[0.3em] text-gnm-violet border-b-2 border-gnm-violet pb-1 flex-shrink-0 transition-all italic">{{ t('blog.categories.all') }}</button>
          <button v-for="cat in categories" :key="cat.id" class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-slate-950 transition-all flex-shrink-0 italic">
            {{ cat.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Featured Master Post (Light) -->
    <section class="py-20 relative z-10" v-if="featured">
      <div class="container mx-auto px-6">
        <div class="relative group animate-reveal-up">
          <!-- Backglow (Light) -->
          <div class="absolute inset-0 bg-gnm-violet/5 blur-[100px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
          
          <div class="overflow-hidden rounded-2xl group lg:rounded-3xl glass-panel border-slate-100 shadow-4xl bg-white backdrop-blur-3xl shadow-slate-200/50">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-16 items-center">
              <div class="aspect-[16/10] bg-slate-50 overflow-hidden relative border-r border-slate-100">
                <img v-if="featured.thumbnail" :src="featured.thumbnail" :alt="featured.title" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
                <div v-else class="absolute inset-0 bg-gradient-to-br from-gnm-violet/10 to-gnm-blue/10" />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                
                <div class="absolute bottom-10 left-10 flex items-center gap-6">
                   <div class="px-6 py-2 rounded-xl bg-slate-950 text-[10px] font-black uppercase tracking-widest text-white shadow-xl italic">
                      {{ featured.category?.name || 'Général' }}
                   </div>
                </div>
              </div>

              <div class="p-12 lg:p-20 lg:pl-0">
                <span class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8 block italic">{{ formatDate(featured.created_at || featured.published_at) }}</span>
                <h2 class="text-4xl lg:text-7xl font-black text-slate-950 mb-10 leading-[0.9] tracking-tighter uppercase group-hover:text-gnm-violet transition-colors duration-500 italic">
                  {{ featured.title }}
                </h2>
                <p class="text-lg lg:text-xl text-slate-500 mb-12 leading-relaxed font-light line-clamp-3 italic">
                  {{ featured.excerpt || featured.content.slice(0, 200) + '...' }}
                </p>
                <div class="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gnm-violet group-hover:text-slate-950 transition-colors italic">
                  <UIcon name="i-lucide-lock" class="w-4 h-4" />
                  {{ t('blog.no_access') }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Post Grid (Light) -->
    <section class="pb-40 relative z-10">
      <div class="container mx-auto px-6">
        <!-- Skeleton Loading (Light) -->
        <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div v-for="i in 6" :key="i" class="glass-panel p-6 rounded-2xl border-slate-100 bg-white animate-pulse">
            <div class="aspect-[16/10] rounded-2xl bg-slate-50 mb-8" />
            <div class="h-3 bg-slate-50 rounded-full mb-4 w-1/3" />
            <div class="h-8 bg-slate-50 rounded-full mb-4" />
            <div class="h-4 bg-slate-50 rounded-full w-3/4" />
          </div>
        </div>

        <!-- Empty State (Light) -->
        <div v-else-if="store.articles.length === 0" class="text-center py-16 border border-dashed border-slate-200 bg-slate-50">
          <div class="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto mb-6">
            <UIcon name="i-lucide-layers-2" class="w-8 h-8 text-slate-300" />
          </div>
          <p class="text-lg font-black text-slate-950 uppercase tracking-tighter mb-2 italic">Aucun article publié pour l'instant</p>
          <p class="text-slate-400 uppercase tracking-widest text-[10px] italic">Revenez bientôt pour plus de contenu premium.</p>
        </div>

        <!-- Articles Grid (Light) -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div 
            v-for="(article, idx) in others" 
            :key="article.id" 
            class="group glass-panel p-6 bg-white rounded-2xl border-slate-100 hover:border-gnm-violet/30 hover:bg-slate-50 transition-all duration-500 animate-reveal-up shadow-xl shadow-slate-200/40 font-black uppercase italic"
            :style="{ animationDelay: `${0.1 * idx}s` }"
          >
            <div class="aspect-[16/10] rounded-xl mb-10 relative overflow-hidden bg-slate-100 border border-slate-100 shadow-2xl">
               <img v-if="article.thumbnail" :src="article.thumbnail" :alt="article.title" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
               <div v-else class="absolute inset-0 bg-gradient-to-br from-gnm-violet/10 to-gnm-blue/10" />
               <div class="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <div class="px-4">
              <div class="flex items-center gap-6 mb-6">
                <span class="text-[11px] font-black uppercase tracking-widest text-gnm-violet italic">{{ article.category?.name || 'Général' }}</span>
                <span class="text-[11px] font-black uppercase tracking-widest text-slate-400 italic">{{ formatDate(article.created_at || article.published_at) }}</span>
              </div>
              
              <h3 class="text-2xl font-black text-slate-950 mb-6 leading-[1.1] uppercase tracking-tighter group-hover:text-gnm-violet transition-colors italic">
                {{ article.title }}
              </h3>
              
              <p class="text-base text-slate-500 line-clamp-2 leading-relaxed font-light mb-10 italic">
                {{ article.excerpt || article.content?.slice(0, 120) + '...' }}
              </p>
              
              <div class="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-gnm-violet transition-colors italic">
                 <UIcon name="i-lucide-lock" class="w-3 h-3" />
                 <span>{{ t('blog.no_access') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Integrated Footer CTA -->
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.animate-reveal-up {
  opacity: 0;
}
</style>
