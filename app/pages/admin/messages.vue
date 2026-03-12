<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()
const toast = useToast()

onMounted(() => {
  store.fetchMessages()
})

const unreadCount = computed(() => store.messages.filter(m => !(m.is_read || m.read)).length)

const handleRead = async (id: number | string) => {
  const m = store.messages.find(msg => msg.id === id)
  if (m && (m.is_read || m.read)) return // Already read

  const success = await store.markMessageAsRead(id)
  if (success) {
    toast.add({
      title: 'Message marqué comme lu',
      color: 'success',
      icon: 'i-lucide-check-circle'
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
    <div class="animate-reveal-up border-b border-slate-200 pb-8">
      <h2 class="text-4xl font-black text-slate-950 uppercase tracking-tighter mb-4 italic">Communications <span class="text-gradient-premium select-none not-italic italic">Vault</span></h2>
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-2">
           <div class="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
           <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400">Status: Connected</p>
        </div>
        <div class="flex items-center gap-2">
           <div class="w-1.5 h-1.5 bg-gnm-violet shadow-[0_0_5px_theme(colors.gnm-violet.500)]" />
           <p class="text-[9px] font-black uppercase tracking-[0.4em] text-gnm-violet">
             {{ unreadCount }} New Nodes Incoming
           </p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-2">
      <div 
        v-for="(m, idx) in store.messages" 
        :key="m.id" 
        @click="handleRead(m.id)"
        class="group relative bg-white p-6 border border-slate-200 hover:border-gnm-violet hover:bg-slate-50 hover:pl-10 transition-all duration-300 cursor-pointer animate-reveal-up shadow-sm"
        :style="{ animationDelay: `${idx * 0.05}s` }"
      >
        <!-- Unread Indicator (Square) -->
        <div v-if="!(m.is_read || m.read)" class="absolute left-0 top-0 bottom-0 w-1 bg-gnm-violet" />
        
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="flex items-start gap-6">
            <div 
              class="w-12 h-12 flex items-center justify-center border transition-all duration-300 shadow-sm"
              :class="[(m.is_read || m.read) 
                ? 'bg-slate-50 border-slate-100 text-slate-300' 
                : 'bg-white border-gnm-violet/20 text-gnm-violet group-hover:bg-slate-950 group-hover:text-white group-hover:border-slate-950']"
            >
              <UIcon :name="!(m.is_read || m.read) ? 'i-lucide-mail-warning' : 'i-lucide-mail-open'" class="w-5 h-5" />
            </div>
            
            <div class="space-y-1 border-l-2 border-transparent group-hover:border-gnm-violet pl-4 transition-all">
              <div class="flex flex-wrap items-center gap-3">
                <h3 :class="['text-lg font-black uppercase tracking-tight transition-colors italic', (m.is_read || m.read) ? 'text-slate-400' : 'text-slate-950 group-hover:text-gnm-violet']">
                  {{ m.full_name || m.name }}
                </h3>
                <span class="text-[8px] text-slate-300 font-bold uppercase tracking-widest border border-slate-100 px-2 py-0.5 bg-slate-50">{{ m.email }}</span>
              </div>
              <p :class="['text-sm font-black uppercase tracking-tight italic', (m.is_read || m.read) ? 'text-slate-400' : 'text-slate-700']">
                {{ m.subject }}
              </p>
              <p class="text-[10px] text-slate-300 font-bold line-clamp-1 italic uppercase tracking-wider">{{ m.message }}</p>
            </div>
          </div>

          <div class="flex items-center justify-between lg:justify-end gap-10">
            <div class="text-right">
              <p class="text-[8px] font-black uppercase tracking-[0.4em] text-slate-300 italic mb-1">Transmission Timestamp</p>
              <p :class="['text-[10px] font-black uppercase tracking-widest italic', (m.is_read || m.read) ? 'text-slate-300' : 'text-slate-400']">{{ formatDate(m.created_at || m.date) }}</p>
            </div>
            
            <UIcon name="i-lucide-chevron-right" class="w-5 h-5 text-slate-200 group-hover:text-gnm-violet group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="store.messages.length === 0" class="py-24 text-center bg-white border border-dashed border-slate-200 shadow-sm animate-reveal-up">
        <div class="w-20 h-20 border border-slate-100 flex items-center justify-center mx-auto mb-6 bg-slate-50">
          <UIcon name="i-lucide-inbox" class="w-8 h-8 text-slate-200" />
        </div>
        <p class="text-xl font-black text-slate-950 uppercase tracking-tighter mb-2 italic">Null signals detected</p>
        <p class="text-slate-400 uppercase tracking-widest text-[8px] italic tracking-[0.3em]">Communication channels are quiet.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

