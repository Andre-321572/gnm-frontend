<template>
  <div class="min-h-screen bg-slate-50 flex relative overflow-hidden font-black">
    <!-- Ambient Background -->
    <div class="absolute inset-0 pointer-events-none z-0">
      <div class="glow-orb top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gnm-violet/5 animate-glow-pulse" />
      <div class="glow-orb bottom-[-20%] left-[-5%] w-[800px] h-[800px] bg-gnm-blue/5 animate-glow-pulse [animation-delay:2s]" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.slate.200)_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.3]" />
    </div>

    <!-- Mobile Overlay (backdrop when sidebar open) -->
    <div 
      v-if="sidebarOpen"
      class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
      @click="sidebarOpen = false"
    />

    <!-- Admin Sidebar -->
    <aside 
      class="bg-white border-r border-slate-200 flex flex-col fixed inset-y-0 z-50 transition-all duration-300 ease-in-out shadow-sm w-72 lg:translate-x-0"
      :class="[sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0']"
    >
      <!-- Sidebar Header -->
      <div class="p-8 pb-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <NuxtLink :to="localePath('/')" class="group block">
          <img src="/Logo GNM transparent.png" alt="GNM Logo" class="h-10 w-auto mb-3 transition-opacity hover:opacity-80" />
          <div class="flex items-center gap-2">
            <span class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Admin Control</span>
            <div class="h-1 w-1 bg-gnm-violet animate-pulse shadow-[0_0_8px_theme(colors.gnm-violet.500)]" />
          </div>
        </NuxtLink>
        <!-- Close button (mobile only) -->
        <button @click="sidebarOpen = false" class="lg:hidden p-2 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
          <UIcon name="i-lucide-x" class="w-5 h-5 text-slate-600" />
        </button>
      </div>

      <!-- Nav Items -->
      <nav class="flex-1 py-6 space-y-1 overflow-y-auto no-scrollbar">
        <NuxtLink 
          v-for="item in navItems" 
          :key="item.path"
          :to="localePath(item.path)"
          class="flex items-center gap-4 px-8 py-4 transition-all group relative border-l-4 italic"
          :class="[
            $route.path === item.path 
              ? 'bg-slate-950 text-white border-gnm-violet' 
              : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 border-transparent'
          ]"
          @click="sidebarOpen = false"
        >
          <UIcon :name="item.icon" class="w-5 h-5 transition-transform duration-300 flex-shrink-0" :class="{'text-gnm-violet': $route.path === item.path}" />
          <span class="text-[10px] font-black uppercase tracking-widest">{{ item.label }}</span>
          <UIcon v-if="$route.path === item.path" name="i-lucide-chevron-right" class="w-4 h-4 ml-auto text-gnm-violet" />
        </NuxtLink>
      </nav>

      <!-- Logout -->
      <div class="p-4 border-t border-slate-100">
        <button @click="handleLogout" class="w-full flex items-center justify-between px-6 py-4 bg-slate-50 hover:bg-red-500 hover:text-white transition-all group border border-slate-200 italic">
          <div class="flex items-center gap-3">
            <UIcon name="i-lucide-log-out" class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span class="text-[10px] font-bold uppercase tracking-widest">Sign Out</span>
          </div>
          <UIcon name="i-lucide-power" class="w-3 h-3" />
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 min-h-screen flex flex-col relative z-10 transition-all duration-300 lg:ml-72">
      
      <!-- Top Header -->
      <header class="h-20 lg:h-24 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <!-- Hamburger (mobile only) + Page Title -->
        <div class="flex items-center gap-4">
          <!-- Hamburger button -->
          <button 
            @click="sidebarOpen = true"
            class="lg:hidden p-2 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <UIcon name="i-lucide-menu" class="w-5 h-5 text-slate-700" />
          </button>
          
          <div>
            <div class="flex items-center gap-2 mb-0.5">
               <div class="w-2 h-2 bg-gnm-violet shadow-[0_0_5px_theme(colors.gnm-violet.500)]" />
               <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 italic hidden lg:block">Architecture Ecosystem / 01</p>
            </div>
            <h1 class="text-xl lg:text-2xl font-black text-slate-950 uppercase tracking-tighter italic">{{ currentPageTitle }}</h1>
          </div>
        </div>
        
        <!-- Right actions -->
        <div class="flex items-center gap-4 lg:gap-8">
          <!-- System Live -->
          <div class="hidden sm:flex items-center gap-3 bg-slate-50 px-4 py-2 border border-slate-200">
            <div class="w-2 h-2 bg-emerald-500 animate-pulse shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
            <span class="text-[9px] font-black uppercase tracking-widest text-slate-500 italic">Status: Live</span>
          </div>
          
          <div class="flex items-center gap-3">
            <UColorModeButton class="text-slate-600 hover:text-slate-950 transition-colors" />
            <div class="w-10 h-10 lg:w-12 lg:h-12 bg-slate-950 border border-slate-800 flex items-center justify-center group cursor-pointer overflow-hidden transition-colors hover:bg-gnm-violet">
              <UIcon name="i-lucide-user" class="text-white w-5 h-5 lg:w-5 lg:h-5" />
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <div class="p-6 lg:p-12 flex-1 bg-slate-50/30">
        <div class="animate-reveal-up" style="animation-delay: 0.2s">
          <slot />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()

const sidebarOpen = ref(false)

// Close sidebar on route change
watch(() => route.path, () => {
  sidebarOpen.value = false
})

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: 'i-lucide-layout-dashboard' },
  { label: 'Blog', path: '/admin/blog', icon: 'i-lucide-file-text' },
  { label: 'Partenaires', path: '/admin/partners', icon: 'i-lucide-users' },
  { label: 'Statistiques', path: '/admin/stats', icon: 'i-lucide-bar-chart-3' },
  { label: 'Messages', path: '/admin/messages', icon: 'i-lucide-mail' },
]

const currentPageTitle = computed(() => {
  const item = navItems.find(i => i.path === route.path)
  return item ? item.label : 'Admin'
})

const handleLogout = () => {
  navigateTo(localePath('/admin/login'))
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.animate-reveal-up {
  opacity: 0;
}
</style>
