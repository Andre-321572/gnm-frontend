<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale, locales, setLocale } = useI18n()
</script>

<template>
  <div class="inline-flex items-center gap-1.5 p-1 rounded-2xl glass-panel border-white/5 bg-white/5 backdrop-blur-3xl shadow-xl">
    <button
      v-for="l in locales"
      :key="l.code"
      @click="setLocale(l.code)"
      class="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 relative group overflow-hidden"
      :class="locale === l.code 
        ? 'bg-gnm-violet text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]' 
        : 'text-neutral-500 hover:text-white hover:bg-white/5'"
    >
      <span class="relative z-10">{{ (l as any).code }}</span>
      <div v-if="locale === l.code" class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
    </button>
  </div>
</template>
