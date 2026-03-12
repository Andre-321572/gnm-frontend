<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({ layout: 'admin' })

const store = useGNMStore()

onMounted(() => {
  store.fetchClients()
})

// Modal state
const showModal = ref(false)
const newName = ref('')
const logoFile = ref<File | null>(null)
const logoPreview = ref<string | null>(null)
const isAdding = ref(false)
const toast = useToast()

const handleFileChange = (e: any) => {
  const file = e.target.files[0]
  if (file) {
    logoFile.value = file
    logoPreview.value = URL.createObjectURL(file)
  }
}

const handleAdd = async () => {
  if (!newName.value.trim()) {
    toast.add({ title: 'Error', description: 'Le nom est obligatoire.', color: 'error' })
    return
  }
  
  if (!logoFile.value) {
    toast.add({ title: 'Error', description: 'Le logo est obligatoire.', color: 'error' })
    return
  }

  isAdding.value = true
  try {
    await store.addClient({ name: newName.value.trim().toUpperCase(), logo: logoFile.value })
    newName.value = ''
    logoFile.value = null
    logoPreview.value = null
    showModal.value = false
    toast.add({
      title: 'Success',
      description: 'Partner registered successfully.',
      color: 'success'
    })
  } catch (err: any) {
    const errorMsg = err.response?.data?.message || 'Erreur lors de l\'ajout du partenaire.'
    toast.add({
      title: 'Registration Error',
      description: errorMsg,
      color: 'error'
    })
  } finally {
    isAdding.value = false
  }
}

const handleDelete = async (id: number) => {
  if (confirm('Voulez-vous vraiment supprimer ce partenaire ?')) {
    await store.removeClient(id)
  }
}
</script>

<template>
  <div class="space-y-12 pb-20 font-black italic">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8 animate-reveal-up">
      <div>
        <h2 class="text-4xl font-black text-slate-950 uppercase tracking-tighter mb-4 italic">Alliance <span class="text-gradient-premium select-none not-italic italic">Network</span></h2>
        <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Manage high-profile architectural partners</p>
      </div>
      <button @click="showModal = true" class="group relative flex items-center gap-4 px-10 py-5 bg-slate-950 text-white font-black hover:bg-gnm-violet transition-all shadow-md uppercase tracking-widest text-[10px] italic border-none">
        <UIcon name="i-lucide-plus" class="w-4 h-4 text-white" />
        Register Partner
      </button>
    </div>

    <!-- Data Grid (Light) -->
    <div class="bg-white border border-slate-200 overflow-hidden animate-reveal-up shadow-sm" style="animation-delay: 0.2s">
      <div class="overflow-x-auto no-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50">
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">ID / Entity Identity</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Corporation Name</th>
              <th class="px-8 py-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic text-right">System Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="(c, idx) in store.clients" :key="c.id" class="group hover:bg-slate-50 transition-all duration-300">
              <td class="px-8 py-6">
                <div class="flex items-center gap-6">
                   <span class="text-[9px] font-black text-slate-300 tracking-widest italic">#{{ 1000 + idx }}</span>
                   <div class="w-16 h-16 bg-white border border-slate-100 flex items-center justify-center overflow-hidden transition-all group-hover:border-gnm-violet shadow-sm">
                     <img v-if="c.logo" :src="store.getMediaUrl(c.logo) || ''" :alt="c.name" class="w-full h-full object-contain p-3 group-hover:scale-110 transition-transform" />
                     <UIcon v-else name="i-lucide-factory" class="w-6 h-6 text-slate-200" />
                   </div>
                </div>
              </td>
              <td class="px-8 py-6">
                 <div class="space-y-0.5 border-l-2 border-transparent group-hover:border-gnm-violet pl-4 transition-all">
                    <p class="font-black text-slate-950 text-xl uppercase tracking-tighter group-hover:text-gnm-violet transition-colors italic">{{ c.name }}</p>
                    <p class="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 italic">Verified Partner Node</p>
                 </div>
              </td>
              <td class="px-8 py-6 text-right">
                <div class="flex items-center justify-end gap-2 italic font-black">
                   <button class="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center text-slate-300 hover:text-gnm-violet hover:border-gnm-violet transition-all shadow-sm">
                      <UIcon name="i-lucide-edit-3" class="w-4 h-4" />
                   </button>
                   <button @click="handleDelete(c.id)" class="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center text-slate-300 hover:text-white hover:bg-red-500 hover:border-red-500 transition-all group/del shadow-sm">
                      <UIcon name="i-lucide-trash-2" class="w-4 h-4" />
                   </button>
                </div>
              </td>
            </tr>
            <tr v-if="store.clients.length === 0">
              <td colspan="3" class="px-8 py-24 text-center">
                <div class="w-16 h-16 border border-dashed border-slate-200 flex items-center justify-center mx-auto mb-6">
                   <UIcon name="i-lucide-users" class="w-8 h-8 text-slate-200" />
                </div>
                <p class="text-sm font-black text-slate-300 uppercase tracking-tighter italic">Initiate partner acquisition...</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Partner Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/20 backdrop-blur-md animate-fade-in" @click.self="showModal = false">
        <div class="w-full max-w-xl bg-white p-12 border border-slate-900 shadow-2xl relative overflow-hidden group">
          <div class="absolute top-0 left-0 w-1 h-full bg-gnm-violet" />
          
          <div class="flex items-center justify-between mb-12 relative z-10 italic">
            <div>
              <h3 class="text-2xl font-black text-slate-950 uppercase tracking-tighter">Entity Registration</h3>
              <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400">Integrate new node to network</p>
            </div>
            <button @click="showModal = false" class="w-10 h-10 bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-950 transition-colors shadow-sm">
              <UIcon name="i-lucide-x" class="w-5 h-5" />
            </button>
          </div>

          <form @submit.prevent="handleAdd" class="relative z-10 space-y-8 italic">
            <div class="space-y-3">
              <label class="text-[9px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Corporation Identity</label>
              <input
                v-model="newName"
                type="text"
                placeholder="EX: TECH-CORE SYSTEMS"
                class="w-full bg-slate-50 border border-slate-200 py-4 px-6 text-slate-950 outline-none focus:border-gnm-violet focus:bg-white transition-all font-black text-xs uppercase tracking-widest placeholder:text-slate-200 shadow-sm"
                required
              />
            </div>

            <div class="space-y-3">
              <label class="text-[9px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Visual Node Identity (Logo)</label>
              <div class="relative group/file">
                <input
                  type="file"
                  accept="image/*"
                  @change="handleFileChange"
                  class="w-full h-24 border border-dashed border-slate-200 text-slate-950 outline-none focus:border-gnm-violet transition-all file:hidden cursor-pointer opacity-0 absolute inset-0 z-10"
                />
                <div class="w-full h-24 bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center gap-6 group-hover/file:border-slate-400 transition-all shadow-sm overflow-hidden relative">
                   <div v-if="logoPreview" class="absolute inset-0">
                      <img :src="logoPreview" class="w-full h-full object-contain opacity-10" />
                   </div>
                   <div :class="['w-10 h-10 flex items-center justify-center border shadow-sm relative z-10', logoFile ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white text-slate-300 border-slate-100']">
                      <UIcon :name="logoFile ? 'i-lucide-check-circle' : 'i-lucide-upload-cloud'" class="w-5 h-5" />
                   </div>
                   <div class="text-left relative z-10">
                      <p class="text-[10px] font-black uppercase tracking-widest" :class="logoFile ? 'text-emerald-500' : 'text-slate-400'">
                        {{ logoFile ? 'Transmission Ready' : 'Drop node signature' }}
                      </p>
                      <p class="text-[9px] text-slate-300 font-bold uppercase tracking-widest">{{ logoFile ? logoFile.name : 'SVG, PNG or WEBP up to 5MB' }}</p>
                   </div>
                </div>
              </div>
            </div>

            <div class="flex gap-4 pt-6 italic font-black">
              <button type="button" @click="showModal = false" class="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-950 transition-all uppercase tracking-widest text-[10px] border border-slate-200">
                Cancel
              </button>
              <button type="submit" :disabled="isAdding" class="flex-1 py-4 bg-slate-950 text-white hover:bg-gnm-violet transition-all shadow-md uppercase tracking-widest text-[10px] border-none">
                {{ isAdding ? 'Authorizing...' : 'Authorize Integration' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out forwards;
}
</style>

