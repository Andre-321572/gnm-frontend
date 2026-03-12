<script setup lang="ts">
import { useGNMStore } from '~/stores/gnm'

definePageMeta({
  layout: false
})

const store = useGNMStore()
const { t } = useI18n()
const email = ref('')
const password = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  isLoading.value = true
  const success = await store.login({ email: email.value, password: password.value })
  isLoading.value = false
  if (success) {
    navigateTo('/admin')
  } else {
    // Premium Toast would be better here
    // For now, keeping logic but styling is the focus
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-black">
    <!-- Ambient Architecture (Light) -->
    <div class="absolute inset-0 z-0">
      <div class="glow-orb top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gnm-violet/5 animate-glow-pulse" />
      <div class="glow-orb bottom-[-20%] left-[-5%] w-[800px] h-[800px] bg-gnm-blue/5 animate-glow-pulse [animation-delay:2s]" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.slate.200)_1px,transparent_1px)] [background-size:60px_60px] opacity-[0.3]" />
    </div>

    <div class="max-w-md w-full relative z-10 animate-reveal-up">
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-8 bg-white border border-slate-200 mb-10 group hover:border-gnm-violet transition-all shadow-sm relative">
          <div class="absolute left-0 top-0 w-1 h-full bg-gnm-violet" />
          <GNMLogo class="h-16 w-auto group-hover:scale-110 transition-transform duration-500" />
        </div>
        <h1 class="text-4xl font-black text-slate-950 uppercase tracking-tighter mb-4 italic">
          <span class="text-gradient-premium select-none">GNM</span> PORTAL
        </h1>
        <p class="text-slate-400 font-black tracking-[0.4em] uppercase text-[9px] px-6 py-2 border border-slate-200 inline-block italic">
          Secure Administrative Access
        </p>
      </div>

      <div class="p-12 border border-slate-900 bg-white/95 shadow-2xl relative overflow-hidden group">
        <!-- Backglow -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-gnm-violet/5 blur-3xl pointer-events-none" />
        <div class="absolute left-0 top-0 w-1.5 h-full bg-gnm-violet" />
        
        <form @submit.prevent="handleLogin" class="relative z-10 space-y-8">
          <div class="space-y-3">
            <label class="text-[9px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Identification</label>
            <div class="relative group">
              <UIcon name="i-lucide-shield-check" class="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-gnm-violet transition-colors" />
              <input 
                v-model="email"
                type="email" 
                placeholder="ADMINISTRATOR EMAIL"
                class="w-full bg-slate-50 border border-slate-200 py-4 pl-14 pr-8 text-slate-950 outline-none focus:border-gnm-violet focus:bg-white transition-all font-black tracking-widest text-xs uppercase italic shadow-sm"
                required
              />
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-[9px] font-black uppercase tracking-[0.5em] text-slate-400 italic">Security Key</label>
            <div class="relative group">
              <UIcon name="i-lucide-key-round" class="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-gnm-violet transition-colors" />
              <input 
                v-model="password"
                type="password" 
                placeholder="••••••••"
                class="w-full bg-slate-50 border border-slate-200 py-4 pl-14 pr-8 text-slate-950 outline-none focus:border-gnm-violet focus:bg-white transition-all font-black tracking-widest text-xs italic shadow-sm"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            :disabled="isLoading"
            class="group relative w-full py-5 bg-slate-950 text-white font-black hover:bg-gnm-violet disabled:opacity-50 transition-all shadow-md uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-6 italic border-none"
          >
            <span v-if="isLoading" class="flex items-center gap-4">
              <UIcon name="i-lucide-loader-2" class="w-5 h-5 animate-spin" />
              AUTHENTICATING...
            </span>
            <span v-else class="flex items-center gap-4">
              ACCESS PORTAL
              <UIcon name="i-lucide-arrow-right" class="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
          </button>
        </form>
      </div>

      <div class="mt-12 text-center">
        <NuxtLink to="/" class="group inline-flex items-center gap-3 text-slate-400 hover:text-slate-950 text-[9px] font-black uppercase tracking-[0.4em] transition-all italic">
          <UIcon name="i-lucide-chevron-left" class="w-3 h-3 group-hover:-translate-x-2 transition-transform" />
          BACK TO ECOSYSTEM
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}
</style>

