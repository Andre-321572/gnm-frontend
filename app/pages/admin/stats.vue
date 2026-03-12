<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()

// Local editable copy of stats
const editableStats = ref({ ...store.stats })

onMounted(async () => {
  await store.fetchStats()
  editableStats.value = { ...store.stats }
})

const statFields = [
  { id: 'experience', label: 'Legacy Experience', icon: 'i-lucide-award', hint: 'Year count (e.g. 5)', color: 'gnm-violet' },
  { id: 'clients', label: 'Satisfied Nodes', icon: 'i-lucide-users-2', hint: 'Entity count (e.g. 150)', color: 'gnm-blue' },
  { id: 'partners', label: 'Tier-1 Collaborators', icon: 'i-lucide-badge-check', hint: 'Partner count (e.g. 12)', color: 'gnm-yellow' }
]

const saved = ref(false)

const handleUpdate = () => {
  store.updateStats(editableStats.value)
  saved.value = true
  setTimeout(() => { saved.value = false }, 2000)
}
</script>

<template>
  <div class="max-w-4xl space-y-16 pb-20 font-black italic">
    <div class="animate-reveal-up border-b border-slate-200 pb-8">
      <h2 class="text-4xl font-black text-slate-950 uppercase tracking-tighter mb-4 italic">Core <span class="text-gradient-premium select-none not-italic italic">Parameters</span></h2>
      <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Calibrate global ecosystem indicators</p>
    </div>

    <div class="grid grid-cols-1 gap-2">
      <div v-for="(field, idx) in statFields" :key="field.id" 
        class="group bg-white p-10 border border-slate-200 hover:border-gnm-violet transition-all duration-500 animate-reveal-up shadow-sm relative overflow-hidden"
        :style="{ animationDelay: `${idx * 0.1}s` }"
      >
        <div class="absolute left-0 top-0 bottom-0 w-1 bg-slate-100 group-hover:bg-gnm-violet transition-colors" />
        
        <div class="flex flex-col md:flex-row md:items-center gap-12 italic">
          <div 
            class="w-16 h-16 flex items-center justify-center border border-slate-100 bg-slate-50 text-slate-400 group-hover:bg-slate-950 group-hover:text-white transition-all duration-300"
          >
            <UIcon :name="field.icon" class="w-8 h-8" />
          </div>
          
          <div class="flex-1 space-y-4 border-l-2 border-transparent group-hover:border-gnm-violet pl-8 transition-all">
            <label :for="field.id" class="text-[9px] font-black uppercase tracking-[0.5em] text-slate-400 block italic leading-none">{{ field.label }}</label>
            <div class="relative">
               <input
                :id="field.id"
                v-model="editableStats[field.id as keyof typeof editableStats]"
                type="text"
                :placeholder="field.hint"
                class="bg-transparent text-5xl font-black text-slate-950 focus:outline-none border-b-2 border-slate-100 focus:border-gnm-violet transition-all w-full pb-4 uppercase tracking-tighter placeholder:text-slate-100 italic"
              />
            </div>
          </div>

          <div class="text-right border-l border-slate-100 pl-12 hidden lg:block">
            <span class="text-[9px] text-slate-300 font-black uppercase tracking-widest block mb-2 italic">Active Value</span>
            <p class="text-4xl font-black text-slate-950 italic tracking-tighter">{{ store.stats[field.id as keyof typeof store.stats] }}<span class="text-gnm-violet ml-1">+</span></p>
          </div>
        </div>
      </div>
    </div>

    <div class="animate-reveal-up" style="animation-delay: 0.4s">
      <button @click="handleUpdate" 
        class="group flex items-center gap-6 px-12 py-5 font-black uppercase tracking-[0.4em] text-[11px] transition-all shadow-md italic border-none" 
        :class="saved ? 'bg-emerald-500 text-white shadow-emerald-500/10' : 'bg-slate-950 text-white hover:bg-gnm-violet shadow-slate-900/10'"
      >
        <UIcon :name="saved ? 'i-lucide-shield-check' : 'i-lucide-save'" class="w-5 h-5" :class="saved ? 'animate-bounce' : 'group-hover:rotate-12 transition-transform'" />
        <span>{{ saved ? 'Parameters Synced' : 'Authorize Update' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

