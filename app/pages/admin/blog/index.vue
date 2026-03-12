<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()
const config = useRuntimeConfig()
const toast = useToast()
const localePath = useLocalePath()

const categories = ref<any[]>([])

onMounted(async () => {
  store.fetchArticles()
  try {
    const res = await store.api.get('/blog-categories')
    categories.value = res.data
  } catch(e) {}
})

const search = ref('')
const selectedCategory = ref('all')

const categoryOptions = computed(() => [
  { id: 'all', label: 'ALL COLLECTIONS' },
  ...categories.value.map((c: any) => ({ id: c.id, label: c.name.toUpperCase() }))
])

const filteredArticles = computed(() => {
  return store.articles.filter(a => {
    const title = a.title || ''
    const matchSearch = title.toLowerCase().includes(search.value.toLowerCase())
    const matchCat = selectedCategory.value === 'all' || (a.category && String(a.category.id) === String(selectedCategory.value))
    return matchSearch && matchCat
  })
})

const toggleFeatured = async (id: string | number) => {
  const article = store.articles.find(a => a.id === id)
  if (!article) return

  const newValue = !article.is_featured
  const success = await store.updateArticle(id, { is_featured: newValue })
  
  if (success) {
    toast.add({
      title: newValue ? 'Article Promoted to Spotlight' : 'Article Regularized',
      color: 'success',
      icon: 'i-lucide-award'
    })
  }
}

const handleDelete = async (id: string | number) => {
  if (confirm('Authorize absolute deletion?')) {
    await store.removeArticle(id)
    toast.add({
      title: 'Transmission Deleted',
      color: 'success',
      icon: 'i-lucide-trash-2'
    })
  }
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>

<template>
  <div class="space-y-12 pb-20 font-black italic">
    <!-- Header Command (Light) -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8 animate-reveal-up">
      <div>
        <h2 class="text-4xl font-black text-slate-950 uppercase tracking-tighter mb-4 italic">Editorial <span class="text-gradient-premium select-none not-italic italic">Archive</span></h2>
        <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">{{ store.articles.length }} Registered Publication Nodes</p>
      </div>
      <NuxtLink :to="localePath('/admin/blog/new')" class="group relative flex items-center gap-4 px-10 py-5 bg-slate-950 text-white font-black hover:bg-gnm-violet transition-all shadow-md uppercase tracking-widest text-[10px] italic border-none">
        <UIcon name="i-lucide-plus" class="w-4 h-4 text-white" />
        Broadcast New Node
      </NuxtLink>
    </div>

    <!-- Interface Controls (Light) -->
    <div class="flex flex-col lg:flex-row gap-4 animate-reveal-up italic" style="animation-delay: 0.1s">
      <div class="relative flex-1 group">
        <UIcon name="i-lucide-search" class="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within/input:text-gnm-violet transition-colors" />
        <input
          v-model="search"
          type="text"
          placeholder="SEARCH ARCHIVE IDENTITY..."
          class="w-full pl-14 pr-8 py-4 bg-white border border-slate-200 text-[10px] font-black text-slate-950 uppercase tracking-widest focus:outline-none focus:border-gnm-violet focus:bg-white transition-all placeholder:text-slate-300 shadow-sm"
        />
      </div>
      <div class="relative group min-w-[280px]">
        <select
          v-model="selectedCategory"
          class="w-full appearance-none px-8 py-4 bg-white border border-slate-200 text-[9px] font-black text-slate-400 focus:text-slate-950 uppercase tracking-[0.2em] focus:outline-none focus:border-gnm-violet transition-all cursor-pointer shadow-sm"
        >
          <option v-for="cat in categoryOptions" :key="cat.id" :value="cat.id">{{ cat.label }}</option>
        </select>
        <UIcon name="i-lucide-chevron-down" class="absolute right-6 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none group-hover:text-slate-950 transition-colors" />
      </div>
    </div>

    <!-- Data Grid (Light) -->
    <div class="bg-white border border-slate-200 overflow-hidden animate-reveal-up shadow-sm" style="animation-delay: 0.2s">
      <div class="overflow-x-auto no-scrollbar">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50">
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Publication Identity</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 hidden md:table-cell italic">Sector</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 hidden lg:table-cell italic">Timestamp</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 hidden lg:table-cell italic">Spotlight</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 text-right italic">Operations</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-if="filteredArticles.length === 0">
              <td colspan="5" class="px-8 py-32 text-center">
                <div class="w-16 h-16 border border-dashed border-slate-200 flex items-center justify-center mx-auto mb-6 shadow-inner">
                   <UIcon name="i-lucide-satellite-dish" class="w-8 h-8 text-slate-200" />
                </div>
                <p class="text-sm font-black text-slate-300 uppercase tracking-tighter italic">No active signals found...</p>
              </td>
            </tr>
            <tr v-for="a in filteredArticles" :key="a.id" class="group hover:bg-slate-50 transition-all duration-300">
              <td class="px-8 py-6">
                <div class="flex items-center gap-6">
                  <div class="w-16 h-16 bg-slate-50 border border-slate-100 flex-shrink-0 overflow-hidden transition-all group-hover:border-gnm-violet shadow-sm">
                    <img v-if="a.thumbnail" :src="a.thumbnail" :alt="a.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div v-else class="w-full h-full flex items-center justify-center text-slate-200">
                       <UIcon name="i-lucide-image" class="w-6 h-6" />
                    </div>
                  </div>
                  <div class="border-l-2 border-transparent group-hover:border-gnm-violet pl-4 transition-all">
                    <p class="font-black text-slate-950 text-lg uppercase tracking-tighter line-clamp-1 max-w-sm mb-0.5 group-hover:text-gnm-violet transition-colors italic">{{ a.title }}</p>
                    <p class="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em] flex items-center gap-2 italic">
                       <UIcon name="i-lucide-user" class="w-3 h-3 text-gnm-violet" />
                       {{ a.author?.name || 'SYSTEM ADMIN' }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-8 py-6 hidden md:table-cell">
                <div class="inline-flex px-3 py-1 bg-slate-50 border border-slate-200 text-slate-400 group-hover:text-slate-950 group-hover:border-slate-950 text-[8px] font-black uppercase tracking-[0.2em] transition-all italic">
                   {{ a.category?.name || 'GENERIC' }}
                </div>
              </td>
              <td class="px-8 py-6 text-[9px] text-slate-300 font-black uppercase tracking-[0.4em] hidden lg:table-cell whitespace-nowrap italic">
                 {{ formatDate(a.created_at || a.published_at) }}
              </td>
              <td class="px-8 py-6 hidden lg:table-cell">
                <button @click="toggleFeatured(a.id)" 
                  class="px-4 py-1.5 text-[8px] font-black uppercase tracking-[0.2em] transition-all border italic"
                  :class="a.is_featured ? 'bg-gnm-violet border-gnm-violet text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-950 hover:border-slate-950'"
                >
                  {{ a.is_featured ? '★ Spotlight' : 'Standard' }}
                </button>
              </td>
              <td class="px-8 py-6 text-right">
                <div class="flex items-center justify-end gap-2 italic font-black">
                   <NuxtLink :to="localePath(`/admin/blog/${a.id}`)" class="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center text-slate-300 hover:text-gnm-violet hover:border-gnm-violet transition-all shadow-sm">
                    <UIcon name="i-lucide-edit-3" class="w-4 h-4" />
                  </NuxtLink>
                  <button @click="handleDelete(a.id)" class="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center text-slate-300 hover:text-white hover:bg-red-500 hover:border-red-500 transition-all group/del shadow-sm">
                    <UIcon name="i-lucide-trash-2" class="w-4 h-4 transition-transform group-hover/del:scale-110" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
.no-scrollbar::-webkit-scrollbar { display: none; }
</style>


