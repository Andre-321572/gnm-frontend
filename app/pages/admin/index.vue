<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()
const localePath = useLocalePath()

onMounted(() => {
  store.fetchStats()
  store.fetchArticles()
  store.fetchClients()
  store.fetchMessages()
})

const stats = computed(() => [
  { label: 'Articles Blog', value: store.articles.length, icon: 'i-lucide-file-text', color: 'text-gnm-blue', bg: 'bg-gnm-blue/10', border: 'border-gnm-blue/20' },
  { label: 'Clients', value: store.clients.length, icon: 'i-lucide-users', color: 'text-gnm-violet', bg: 'bg-gnm-violet/10', border: 'border-gnm-violet/20' },
  { label: 'Messages Reçus', value: store.messages.length, icon: 'i-lucide-mail', color: 'text-gnm-yellow', bg: 'bg-gnm-yellow/10', border: 'border-gnm-yellow/20' },
  { label: 'Expérience', value: store.stats.experience + ' ans', icon: 'i-lucide-award', color: 'text-white', bg: 'bg-white/10', border: 'border-white/20' },
])

const recentMessages = computed(() =>
  store.messages.slice(0, 4).map(m => ({
    icon: 'i-lucide-mail',
    color: 'text-gnm-yellow',
    bg: 'bg-gnm-yellow/10',
    action: `Message de ${m.full_name || m.name || 'Inconnu'}`,
    detail: m.subject || m.email || 'Nouveau contact',
    time: m.created_at ? new Date(m.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }) : '—',
    isRead: m.is_read
  }))
)

const recentArticles = computed(() =>
  store.articles.slice(0, 2).map(a => ({
    icon: 'i-lucide-file-text',
    color: 'text-gnm-blue',
    bg: 'bg-gnm-blue/10',
    action: `Article publié : ${a.title}`,
    detail: a.category?.name || 'Blog GNM',
    time: a.created_at ? new Date(a.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }) : '—',
    isRead: true
  }))
)

const recentActivities = computed(() => [
  ...recentMessages.value,
  ...recentArticles.value
].slice(0, 6))
</script>

<template>
  <div class="space-y-12 pb-20 font-black italic">
    <!-- Quick Stats Architecture (Light) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="(s, idx) in stats" :key="s.label" 
        class="group bg-white p-8 border border-slate-200 hover:border-gnm-violet transition-all duration-300 animate-reveal-up shadow-sm relative overflow-hidden"
        :style="{ animationDelay: `${idx * 0.1}s` }"
      >
        <div class="absolute top-0 left-0 w-1 h-full bg-slate-100 group-hover:bg-gnm-violet transition-colors" />
        <div class="flex items-start justify-between mb-4">
          <div 
            class="w-12 h-12 flex items-center justify-center border border-slate-100 bg-slate-50 text-slate-400 group-hover:bg-slate-950 group-hover:text-white transition-all duration-300 shadow-sm"
          >
             <UIcon :name="s.icon" class="w-6 h-6" />
          </div>
          <div class="text-right">
            <p class="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1 italic">{{ s.label }}</p>
            <h3 class="text-3xl font-black text-slate-950 tracking-tighter italic">{{ s.value }}</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Activity Control Center (Light) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Quick Actions (New) -->
      <div class="lg:col-span-4 space-y-6 animate-reveal-up" style="animation-delay: 0.3s">
        <h2 class="text-2xl font-black text-slate-950 uppercase tracking-tighter italic border-b-2 border-slate-900 inline-block pb-1 mb-4">Quick Commands</h2>
         <div class="grid grid-cols-1 gap-2">
            <NuxtLink :to="localePath('/admin/blog/new')" class="group p-6 bg-slate-950 text-white flex items-center justify-between hover:bg-gnm-violet transition-all shadow-md italic">
               <div class="flex items-center gap-4">
                  <UIcon name="i-lucide-plus" class="w-5 h-5" />
                  <div>
                     <p class="text-[10px] font-black uppercase tracking-widest">Create Blog Node</p>
                  </div>
               </div>
               <UIcon name="i-lucide-arrow-right" class="w-4 h-4 opacity-100 group-hover:translate-x-1 transition-transform" />
            </NuxtLink>

            <button @click="navigateTo(localePath('/admin/partners'))" class="group p-6 bg-white border border-slate-200 flex items-center justify-between hover:border-gnm-violet transition-all shadow-sm italic">
               <div class="flex items-center gap-4">
                  <UIcon name="i-lucide-users" class="w-5 h-5 text-slate-400 group-hover:text-gnm-violet" />
                  <div class="text-left">
                     <p class="text-[10px] font-black uppercase tracking-widest text-slate-950">Add Partner</p>
                  </div>
               </div>
               <UIcon name="i-lucide-arrow-right" class="text-gnm-violet w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
         </div>
      </div>

      <div class="lg:col-span-8 bg-white p-10 border border-slate-200 shadow-sm animate-reveal-up" style="animation-delay: 0.4s">
        <div class="flex items-center justify-between mb-10">
           <div>
              <h2 class="text-2xl font-black text-slate-950 uppercase tracking-tighter italic">Command Feed</h2>
              <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Real-time system interactions</p>
           </div>
           <NuxtLink :to="localePath('/admin/messages')" class="px-6 py-3 bg-white border border-slate-900 text-[9px] font-black uppercase tracking-widest text-slate-900 hover:bg-slate-950 hover:text-white transition-all italic">
              View All Logs
           </NuxtLink>
        </div>

        <div class="space-y-1">
          <!-- Empty state -->
          <div v-if="recentActivities.length === 0" class="py-20 text-center bg-slate-50 border border-slate-100">
            <UIcon name="i-lucide-activity" class="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Awaiting system data...</p>
          </div>

          <div v-for="(act, idx) in recentActivities" :key="idx" class="p-4 bg-white border-b border-slate-100 hover:bg-slate-50 hover:pl-6 transition-all flex items-center justify-between group">
            <div class="flex items-center gap-4">
              <div 
                class="w-10 h-10 flex items-center justify-center flex-shrink-0 border border-slate-100 bg-slate-50 text-slate-400 group-hover:bg-slate-950 group-hover:text-white transition-colors"
              >
                <UIcon :name="act.icon" class="w-5 h-5" />
              </div>
              <div>
                <div class="flex items-center gap-3 mb-0.5 italic">
                   <p class="text-sm font-black text-slate-950 leading-tight uppercase tracking-tight group-hover:text-gnm-violet transition-colors">
                     {{ act.action }}
                   </p>
                   <div v-if="!act.isRead" class="w-1.5 h-1.5 bg-gnm-violet animate-pulse" />
                </div>
                <p class="text-[9px] text-slate-400 font-bold italic uppercase tracking-wider">{{ act.detail }}</p>
              </div>
            </div>
            <div class="text-right flex items-center gap-4">
               <span class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300 italic">{{ act.time }}</span>
               <UIcon name="i-lucide-chevron-right" class="text-slate-200 w-4 h-4 group-hover:text-gnm-violet group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

