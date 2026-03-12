<script setup lang="ts">
const { t } = useI18n()

const formData = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  message: ''
})

const services = computed(() => [
  t('cta.form.service_options.infra'),
  t('cta.form.service_options.print'),
  t('cta.form.service_options.cyber'),
  t('cta.form.service_options.formation'),
  t('cta.form.service_options.support'),
  t('cta.form.service_options.other')
])

const benefits = computed(() => [
  t('cta.benefits.b1'),
  t('cta.benefits.b2'),
  t('cta.benefits.b3'),
  t('cta.benefits.b4')
])

const isSubmitting = ref(false)
const submitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  submitted.value = true
}
</script>

<template>
  <section id="devis" class="py-40 relative overflow-hidden bg-white">
    <!-- Ambient Background Architecture (Light) -->
    <div class="absolute inset-0 z-0">
      <div class="glow-orb top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gnm-violet/5 animate-glow-pulse" />
      <div class="glow-orb bottom-[-20%] left-[-5%] w-[800px] h-[800px] bg-gnm-blue/5 animate-glow-pulse [animation-delay:2s]" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.slate.100)_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.5]" />
    </div>

    <div class="container mx-auto px-6 relative z-10">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

        <!-- Left Column: Content (Light) -->
        <div class="lg:col-span-7 animate-reveal-up">
          <span class="text-xs font-black uppercase tracking-[0.5em] text-gnm-violet mb-8 block italic">{{ t('cta.badge') }}</span>
          <h2 class="text-5xl lg:text-8xl font-black text-slate-950 leading-[0.85] tracking-tighter uppercase mb-10">
            {{ t('cta.title') }} <br>
            <span class="text-gradient-premium select-none italic underline decoration-slate-100 decoration-8 underline-offset-16">{{ t('cta.title_accent') }}</span>
          </h2>
          
          <p class="text-xl lg:text-2xl text-slate-500 max-w-2xl font-light leading-relaxed mb-12 italic border-l-2 border-slate-100 pl-8">
            {{ t('cta.description') }}
          </p>

          <!-- Benefits Grid (Light) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            <div v-for="benefit in benefits" :key="benefit"
              class="flex items-center gap-4 group">
              <div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-gnm-violet group-hover:border-gnm-violet transition-all duration-300">
                <UIcon name="i-lucide-check" class="w-5 h-5 text-gnm-violet group-hover:text-white" />
              </div>
              <span class="text-lg font-black text-slate-900 italic tracking-tight uppercase">{{ benefit }}</span>
            </div>
          </div>

          <!-- Contact Snippet (Light) -->
          <div class="flex flex-wrap gap-6 pt-12 border-t border-slate-100">
            <a href="tel:+22891067001" class="flex items-center gap-4 px-8 py-4 glass-panel bg-white rounded-2xl hover:bg-slate-50 transition-all border-slate-100 group shadow-lg">
              <UIcon name="i-lucide-phone" class="w-6 h-6 text-gnm-violet group-hover:scale-110 transition-transform" />
              <div class="text-left">
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Contact Direct</p>
                <p class="text-slate-950 font-black tracking-tight text-lg">+228 91 06 70 01</p>
              </div>
            </a>
            <a href="mailto:contact@gnm.com.tg" class="flex items-center gap-4 px-8 py-4 glass-panel bg-white rounded-2xl hover:bg-slate-50 transition-all border-slate-100 group shadow-lg">
              <UIcon name="i-lucide-mail" class="w-6 h-6 text-gnm-violet group-hover:scale-110 transition-transform" />
              <div class="text-left">
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Email Support</p>
                <p class="text-slate-950 font-black tracking-tight text-lg">contact@gnm.com.tg</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Right Column: Form (Light) -->
        <div class="lg:col-span-5 animate-reveal-up" style="animation-delay: 0.2s">
          <div class="relative group">
            <!-- Subtle Backglow (Light) -->
            <div class="absolute inset-0 bg-gnm-violet/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
            
            <div class="glass-panel p-10 lg:p-14 rounded-2xl border-slate-200 bg-white shadow-2xl relative overflow-hidden backdrop-blur-3xl shadow-slate-200/50">
              <!-- Success State -->
              <div v-if="submitted" class="flex flex-col items-center justify-center py-20 text-center gap-8 animate-reveal-up">
                <div class="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-xl">
                  <UIcon name="i-lucide-party-popper" class="w-12 h-12 text-gnm-violet animate-float" />
                </div>
                <div class="space-y-4">
                  <h3 class="text-3xl font-black text-slate-950 uppercase tracking-tight italic">{{ t('cta.form.success_title') }}</h3>
                  <p class="text-slate-500 text-lg font-light leading-relaxed italic">{{ t('cta.form.success_desc') }}</p>
                </div>
                <button 
                  class="px-10 py-4 rounded-xl border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest text-xs transition-all shadow-xl"
                  @click="submitted = false; Object.assign(formData, { name: '', email: '', company: '', phone: '', service: '', message: '' })"
                >
                  {{ t('cta.form.new_request') }}
                </button>
              </div>

              <!-- Form State (Light) -->
              <form v-else class="space-y-8" @submit.prevent="handleSubmit">
                <h3 class="text-2xl font-black text-slate-950 uppercase tracking-widest mb-10 italic">{{ t('cta.form.title') }}</h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.name') }}</label>
                    <input v-model="formData.name" type="text" required :placeholder="t('cta.form.placeholder_name')"
                      class="w-full bg-slate-50 border-b-2 border-slate-100 py-3 text-slate-900 placeholder:text-slate-300 focus:border-gnm-violet outline-none transition-all uppercase text-sm font-black tracking-tight px-3 rounded-t-lg" />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.email') }}</label>
                    <input v-model="formData.email" type="email" required :placeholder="t('cta.form.placeholder_email')"
                      class="w-full bg-slate-50 border-b-2 border-slate-100 py-3 text-slate-900 placeholder:text-slate-300 focus:border-gnm-violet outline-none transition-all text-sm font-black tracking-tight px-3 rounded-t-lg" />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.company') }}</label>
                    <input v-model="formData.company" type="text" :placeholder="t('cta.form.placeholder_company')"
                      class="w-full bg-slate-50 border-b-2 border-slate-100 py-3 text-slate-900 placeholder:text-slate-300 focus:border-gnm-violet outline-none transition-all uppercase text-sm font-black tracking-tight px-3 rounded-t-lg" />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.phone') }}</label>
                    <input v-model="formData.phone" type="tel" placeholder="+228 xx xx xx xx"
                      class="w-full bg-slate-50 border-b-2 border-slate-100 py-3 text-slate-900 placeholder:text-slate-300 focus:border-gnm-violet outline-none transition-all text-sm font-black tracking-tight px-3 rounded-t-lg" />
                  </div>
                </div>

                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.service') }}</label>
                  <select v-model="formData.service" required class="w-full bg-slate-50 border-b-2 border-slate-100 py-4 text-slate-900 focus:border-gnm-violet outline-none transition-all appearance-none cursor-pointer text-sm font-black uppercase tracking-tight px-3 rounded-t-lg">
                    <option value="" disabled class="bg-white">{{ t('cta.form.service_placeholder') }}</option>
                    <option v-for="s in services" :key="s" :value="s" class="bg-white">{{ s }}</option>
                  </select>
                </div>

                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ t('cta.form.message') }}</label>
                  <textarea v-model="formData.message" rows="3" :placeholder="t('cta.form.placeholder_message')"
                    class="w-full bg-slate-50 border-b-2 border-slate-100 py-3 text-slate-900 placeholder:text-slate-300 focus:border-gnm-violet outline-none transition-all resize-none text-sm font-black tracking-tight px-3 rounded-t-lg"></textarea>
                </div>

                <button
                  type="submit"
                  class="group relative w-full py-6 bg-slate-950 text-white font-black rounded-2xl flex items-center justify-center gap-4 hover:bg-gnm-violet hover:scale-105 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  :disabled="isSubmitting"
                >
                  <UIcon v-if="isSubmitting" name="i-lucide-loader-2" class="w-6 h-6 animate-spin" />
                  <UIcon v-else name="i-lucide-send-horizontal" class="w-6 h-6 group-hover:translate-x-1 group-hover:translate-y-[-1px] transition-transform" />
                  <span class="text-lg uppercase tracking-widest italic">
                    {{ isSubmitting ? t('cta.form.submitting') : t('cta.form.submit') }}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.animate-reveal-up {
  opacity: 0;
}

select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.5em;
}
</style>

