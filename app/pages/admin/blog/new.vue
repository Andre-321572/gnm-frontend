<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()
const router = useRouter()
const config = useRuntimeConfig()
const toast = useToast()
const localePath = useLocalePath()

const form = ref({
  title: '',
  excerpt: '',
  content: '',
  categoryId: '',
  readTime: 5,
  featured: false,
  thumbnail: null as File | null
})

const isSubmitting = ref(false)
const thumbnailPreview = ref<string | null>(null)
const blogCategories = ref<any[]>([])

const handleFileChange = (e: any) => {
  const file = e.target.files[0]
  if (file) {
    form.value.thumbnail = file
    thumbnailPreview.value = URL.createObjectURL(file)
  }
}

onMounted(async () => {
  try {
    const res = await store.api.get('/blog-categories')
    blogCategories.value = res.data
  } catch(e) {
    console.error('Failed to load categories', e)
  }
})

const handleSave = async () => {
  if (!form.value.title || !form.value.content || !form.value.categoryId) {
    toast.add({
      title: 'Missing Core Data',
      description: 'Identity, sector, and telemetry data are mandatory.',
      color: 'warning',
      icon: 'i-lucide-shield-alert'
    })
    return
  }

  isSubmitting.value = true
  
  try {
    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('blog_category_id', form.value.categoryId)
    formData.append('content', form.value.content)
    formData.append('status', 'published') 
    formData.append('is_featured', form.value.featured ? '1' : '0')
    
    if (form.value.excerpt) {
      formData.append('excerpt', form.value.excerpt)
    }
    
    if (form.value.thumbnail) {
      formData.append('thumbnail', form.value.thumbnail)
    }

    await store.addArticle(formData)
    toast.add({
      title: 'Node Integrated',
      description: "Successful broadcast to GNM Ecosystem.",
      color: 'success',
      icon: 'i-lucide-check-circle'
    })

    setTimeout(() => {
      router.push(localePath('/admin/blog'))
    }, 1500)
  } catch (error) {
    console.error(error)
    toast.add({
      title: 'Broadcast Error',
      description: "Failed to synchronize node with the network.",
      color: 'error',
      icon: 'i-lucide-alert-circle'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="space-y-12 max-w-5xl mx-auto pb-40 font-black italic">
    <!-- Header Controls (Light) -->
    <div class="flex items-center gap-8 animate-reveal-up">
      <NuxtLink :to="localePath('/admin/blog')" class="w-14 h-14 bg-white glass-panel border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 hover:text-gnm-violet hover:border-gnm-violet/30 transition-all group shadow-xl shadow-slate-100/50">
        <UIcon name="i-lucide-arrow-left" class="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </NuxtLink>
      <div>
        <h2 class="text-4xl font-black text-slate-950 uppercase tracking-tighter italic">Content <span class="text-gradient-premium select-none not-italic italic">Genesis</span></h2>
        <p class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Architect new information clusters</p>
      </div>
    </div>

    <!-- Interface Module (Light) -->
    <div class="glass-panel bg-white rounded-[4rem] border-slate-100 p-10 lg:p-14 shadow-5xl relative overflow-hidden group animate-reveal-up shadow-slate-200/50" style="animation-delay: 0.2s">
      <div class="absolute top-0 right-0 w-80 h-80 bg-gnm-violet/5 blur-[100px] pointer-events-none" />
      
      <form @submit.prevent="handleSave" class="relative z-10 space-y-12 italic">
        <!-- Title & Sector -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
           <div class="lg:col-span-8 space-y-4">
              <label class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 ml-4 italic">Cluster Identity (Title)</label>
              <input
                v-model="form.title"
                type="text"
                placeholder="DEFINE NODE IDENTITY..."
                class="w-full bg-slate-50 border border-slate-100 py-7 px-8 rounded-3xl text-slate-950 font-black text-2xl uppercase tracking-tighter focus:outline-none focus:border-gnm-violet focus:bg-white transition-all placeholder:text-slate-100 italic shadow-inner"
                required
              />
           </div>
           <div class="lg:col-span-4 space-y-4">
              <label class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 ml-4 italic">System Sector</label>
              <div class="relative group/select">
                 <select
                  v-model="form.categoryId"
                  class="w-full bg-slate-50 border border-slate-100 py-7 px-8 rounded-3xl text-slate-950 font-black text-sm uppercase tracking-widest focus:outline-none focus:border-gnm-violet focus:bg-white transition-all appearance-none cursor-pointer shadow-inner"
                  required
                >
                  <option value="" disabled selected>SELECT SECTOR</option>
                  <option v-for="cat in blogCategories" :key="cat.id" :value="cat.id">{{ cat.name.toUpperCase() }}</option>
                </select>
                <UIcon name="i-lucide-chevron-down" class="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 pointer-events-none group-hover/select:text-slate-950 transition-colors" />
              </div>
           </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <!-- Thumbnail Matrix -->
          <div class="lg:col-span-5 space-y-4">
            <label class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 ml-4 italic">Visual Signature</label>
            <div class="flex items-center gap-6">
              <!-- Matrix Preview (Light) -->
              <div class="w-40 h-28 rounded-3xl glass-panel bg-slate-50 border-slate-100 flex-shrink-0 relative overflow-hidden group/thumb cursor-pointer shadow-inner">
                <img v-if="thumbnailPreview" :src="thumbnailPreview" class="w-full h-full object-cover transition-transform duration-700 group-hover/thumb:scale-110" />
                <div v-else class="w-full h-full flex items-center justify-center text-slate-200">
                   <UIcon name="i-lucide-camera" class="w-10 h-10" />
                </div>
                <div class="absolute inset-0 bg-gnm-violet/20 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                   <UIcon name="i-lucide-zap" class="w-8 h-8 text-white animate-pulse" />
                </div>
                <input
                  type="file"
                  accept="image/*"
                  @change="handleFileChange"
                  class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />
              </div>

              <div class="flex-grow space-y-2">
                 <p class="text-[10px] font-black text-slate-950 uppercase tracking-widest">{{ form.thumbnail ? 'SIGNATURE CAPTURED' : 'AWAITING INPUT' }}</p>
                 <p class="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed line-clamp-2">
                   {{ form.thumbnail ? form.thumbnail.name : 'Vortex signal: PNG/WEBP' }}
                 </p>
              </div>
            </div>
          </div>

          <!-- Spotlight & Brief -->
          <div class="lg:col-span-7 space-y-4">
            <label class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 ml-4 italic">Node Summary (Excerpt)</label>
            <textarea
              v-model="form.excerpt"
              rows="3"
              placeholder="BRIEF CLUSTER TELEMETRY..."
              class="w-full bg-slate-50 border border-slate-100 py-6 px-8 rounded-3xl text-sm font-black text-slate-700 italic focus:outline-none focus:border-gnm-violet focus:bg-white transition-all resize-none placeholder:text-slate-100 shadow-inner"
            ></textarea>
          </div>
        </div>

        <!-- Configuration -->
        <div class="flex items-center gap-8 p-8 rounded-[2rem] bg-slate-50 border border-slate-100 group/toggle cursor-pointer shadow-inner" @click="form.featured = !form.featured">
          <div class="w-16 h-10 rounded-full bg-slate-200 border border-slate-300 relative transition-all duration-500 shadow-inner" :class="{'bg-gnm-violet border-gnm-violet shadow-gnm-violet/30': form.featured}">
             <div class="absolute top-1 left-1 w-7 h-7 bg-white rounded-full transition-all duration-500 shadow-md" :class="{'translate-x-6': form.featured}" />
          </div>
          <div>
            <p class="text-sm font-black text-slate-950 uppercase tracking-widest">Global Spotlight Protocol</p>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Elevate this cluster to primary system display</p>
          </div>
        </div>

        <!-- Telemetry Data (Content - Light) -->
        <div class="space-y-4">
          <div class="flex items-center justify-between ml-4">
             <label class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Information Stream (Content)</label>
             <span class="text-[10px] font-black text-slate-200 uppercase tracking-widest">Matrix Markdown Ready</span>
          </div>
          <textarea
            v-model="form.content"
            rows="15"
            placeholder="STREAMS OF INTELLIGENCE..."
            class="w-full bg-slate-50 border border-slate-100 py-10 px-10 rounded-[3rem] text-lg font-black text-slate-700 leading-relaxed focus:outline-none focus:border-gnm-violet focus:bg-white transition-all resize-y placeholder:text-slate-100 shadow-inner italic"
            required
          ></textarea>
        </div>

        <!-- Final Authorization -->
        <div class="flex flex-col sm:flex-row justify-end gap-6 pt-10 border-t border-slate-50">
          <button type="button" @click="router.push(localePath('/admin/blog'))" class="px-12 py-6 bg-slate-50 text-slate-400 hover:text-slate-950 font-black rounded-3xl transition-all uppercase tracking-widest text-xs border border-slate-100 shadow-sm">
            REJECT GENESIS
          </button>
          <button type="submit" :disabled="isSubmitting" 
            class="group relative px-16 py-6 bg-slate-950 text-white font-black rounded-[2.5rem] hover:bg-gnm-violet hover:scale-105 disabled:opacity-50 transition-all shadow-4xl shadow-slate-900/10 uppercase tracking-widest text-xs flex items-center gap-4 italic"
          >
            <div v-if="!isSubmitting" class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            
            <UIcon v-if="isSubmitting" name="i-lucide-loader-2" class="w-6 h-6 animate-spin" />
            <UIcon v-else name="i-lucide-zap" class="w-6 h-6 text-white" />
            {{ isSubmitting ? 'BROADCASTING...' : 'AUTHORIZE INJECTION' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

