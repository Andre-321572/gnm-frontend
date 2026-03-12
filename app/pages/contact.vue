<script setup lang="ts">
const { t } = useI18n()
const config = useRuntimeConfig()
const toast = useToast()
const route = useRoute()

// Configuration SEO
useSeoMeta({
  title: t('contact.seo.title'),
  description: t('contact.seo.desc'),
  ogTitle: t('contact.seo.title'),
  ogDescription: t('contact.seo.desc'),
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

// Données de contact structurées
const contactInfo = computed(() => [
  { 
    id: 'address',
    label: t('contact.info.labels.address'), 
    value: 'Rue des NATIONS, Immeuble AFRIQUE ASSURANCES, 4ème étage, Lomé', 
    icon: 'i-lucide-map-pin', 
    color: 'gnm-violet',
    details: 'Face à l\'hôtel 2 Février'
  },
  { 
    id: 'email',
    label: t('contact.info.labels.email'), 
    value: 'contact@gnm.com.tg', 
    icon: 'i-lucide-mail', 
    href: 'mailto:contact@gnm.com.tg', 
    color: 'gnm-blue' 
  },
  { 
    id: 'phone',
    label: t('contact.info.labels.phone'), 
    value: '(+228) 91 06 70 01', 
    secondary: '(+228) 99 73 50 12',
    icon: 'i-lucide-phone', 
    href: 'tel:+22891067001', 
    color: 'gnm-yellow' 
  }
])

// Structure du formulaire typée
interface ContactForm {
  full_name: string
  email: string
  phone: string
  company: string
  subject: 'strat' | 'infra' | 'print' | 'support'
  message: string
}

const form = ref<ContactForm>({
  full_name: '',
  email: '',
  phone: '',
  company: '',
  subject: 'strat',
  message: ''
})

const isSubmitting = ref(false)
const errors = ref<Partial<Record<keyof ContactForm, string>>>({})

// Validation du formulaire
const validateForm = (): boolean => {
  const newErrors: Partial<Record<keyof ContactForm, string>> = {}
  
  if (!form.value.full_name?.trim()) {
    newErrors.full_name = 'Le nom est requis'
  }
  
  if (!form.value.email?.trim()) {
    newErrors.email = 'L\'email est requis'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    newErrors.email = 'Email invalide'
  }
  
  if (!form.value.message?.trim()) {
    newErrors.message = 'Le message est requis'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

// Soumission du formulaire
const handleSubmit = async () => {
  if (!validateForm()) {
    toast.add({
      title: 'Formulaire incomplet',
      description: 'Veuillez remplir tous les champs requis',
      color: 'warning',
      icon: 'i-lucide-alert-circle'
    })
    return
  }

  isSubmitting.value = true

  try {
    await $fetch(`${config.public.apiBase}/contact`, {
      method: 'POST',
      body: form.value
    })
    
    toast.add({
      title: 'Message envoyé !',
      description: 'Nous avons bien reçu votre message et vous répondrons sous 24h.',
      color: 'success',
      icon: 'i-lucide-check-circle'
    })

    // Reset form
    form.value = { 
      full_name: '', 
      email: '', 
      phone: '', 
      company: '', 
      subject: 'strat', 
      message: '' 
    }
    
    errors.value = {}
    
  } catch (e) {
    console.error('Erreur lors de l\'envoi:', e)
    toast.add({
      title: 'Erreur',
      description: 'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer.',
      color: 'error',
      icon: 'i-lucide-alert-circle'
    })
  } finally {
    isSubmitting.value = false
  }
}

// Sujet pré-selectionné depuis l'URL
onMounted(() => {
  if (route.query.subject && ['strat', 'infra', 'print', 'support'].includes(route.query.subject as string)) {
    form.value.subject = route.query.subject as ContactForm['subject']
  }
})
</script>

<template>
  <main class="bg-white min-h-screen">
    <!-- Hero Section -->
    <section class="relative pt-64 pb-32 overflow-hidden">
      <!-- Background avec overlay -->
      <div class="absolute inset-0 z-0">
        <img 
          src="/img/1682023.jpg" 
          class="w-full h-full object-cover object-center opacity-90"
          alt="Support client"
          loading="eager"
        />
        <!-- Gradient overlay ultra-léger -->
        <div class="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/30" />
        
        <!-- Éléments décoratifs -->
        <div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,theme(colors.gnm-violet/0.05),transparent_50%)]" />
        <div class="absolute -top-40 -right-40 w-96 h-96 bg-gnm-violet/5 rounded-full blur-3xl" />
        <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-gnm-blue/5 rounded-full blur-3xl" />
      </div>

      <!-- Contenu Hero -->
      <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-3xl">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-8">
            <span class="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span class="text-xs font-semibold uppercase tracking-wider text-white">
              {{ t('contact.header.badge') }}
            </span>
          </div>

          <!-- Titre -->
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            {{ t('contact.header.title') }}
            <span class="block text-white mt-2">
              {{ t('contact.header.title_accent') }}
            </span>
          </h1>

          <!-- Description -->
          <p class="text-lg text-white/90 max-w-2xl leading-relaxed font-medium">
          </p>
        </div>
      </div>
    </section>

    <!-- Section Contact -->
    <section class="pb-40 pt-24 relative z-20">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <!-- Formulaire -->
          <div class="lg:col-span-7">
            <div class="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 md:p-12">
              <!-- En-tête du formulaire -->
              <div class="mb-10">
                <h2 class="text-2xl font-bold text-slate-900 mb-2">
                  Envoyez-nous un message
                </h2>
                <p class="text-slate-600">
                  Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                </p>
              </div>

              <!-- Formulaire -->
              <form @submit.prevent="handleSubmit" class="space-y-8">
                <!-- Nom & Email -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-2">
                      Nom complet <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="form.full_name" 
                      type="text" 
                      :class="['w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:ring-2', 
                        errors.full_name ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-gnm-violet focus:ring-gnm-violet/20']"
                      placeholder="Jean Dupont"
                    />
                    <p v-if="errors.full_name" class="mt-1 text-sm text-red-500">{{ errors.full_name }}</p>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-2">
                      Email <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="form.email" 
                      type="email" 
                      :class="['w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:ring-2',
                        errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-gnm-violet focus:ring-gnm-violet/20']"
                      placeholder="jean.dupont@exemple.com"
                    />
                    <p v-if="errors.email" class="mt-1 text-sm text-red-500">{{ errors.email }}</p>
                  </div>
                </div>

                <!-- Téléphone & Entreprise -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-2">
                      Téléphone
                    </label>
                    <input 
                      v-model="form.phone" 
                      type="tel" 
                      class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-gnm-violet focus:outline-none focus:ring-2 focus:ring-gnm-violet/20 transition-colors"
                      placeholder="(+228) 91 06 70 01"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-slate-700 mb-2">
                      Entreprise
                    </label>
                    <input 
                      v-model="form.company" 
                      type="text" 
                      class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-gnm-violet focus:outline-none focus:ring-2 focus:ring-gnm-violet/20 transition-colors"
                      placeholder="Nom de votre société"
                    />
                  </div>
                </div>

                <!-- Sujet -->
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">
                    Sujet de votre demande
                  </label>
                  <select 
                    v-model="form.subject" 
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-gnm-violet focus:outline-none focus:ring-2 focus:ring-gnm-violet/20 transition-colors appearance-none bg-white"
                  >
                    <option value="strat">Stratégie & Conseil</option>
                    <option value="infra">Infrastructure & Cloud</option>
                    <option value="print">Solutions d'impression</option>
                    <option value="support">Support technique</option>
                  </select>
                </div>

                <!-- Message -->
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">
                    Votre message <span class="text-red-500">*</span>
                  </label>
                  <textarea 
                    v-model="form.message" 
                    rows="5" 
                    :class="['w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:ring-2 resize-none',
                      errors.message ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-gnm-violet focus:ring-gnm-violet/20']"
                    placeholder="Décrivez votre projet ou votre demande..."
                  />
                  <p v-if="errors.message" class="mt-1 text-sm text-red-500">{{ errors.message }}</p>
                </div>

                <!-- Submit -->
                <button 
                  type="submit" 
                  :disabled="isSubmitting"
                  class="w-full px-8 py-4 bg-gnm-violet hover:bg-gnm-violet/90 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  <span v-if="isSubmitting" class="flex items-center gap-2">
                    <UIcon name="i-lucide-loader-2" class="w-5 h-5 animate-spin" />
                    Envoi en cours...
                  </span>
                  <span v-else class="flex items-center gap-2">
                    <UIcon name="i-lucide-send" class="w-5 h-5" />
                    {{ t('contact.form.submit') }}
                  </span>
                </button>

                <!-- Mention légale -->
                <p class="text-xs text-slate-500 text-center">
                  En soumettant ce formulaire, vous acceptez que vos données soient traitées pour répondre à votre demande.
                </p>
              </form>
            </div>
          </div>

          <!-- Informations de contact -->
          <div class="lg:col-span-5">
            <div class="space-y-8">
              <!-- Badge -->
              <div class="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
                <span class="w-2 h-2 bg-gnm-blue rounded-full" />
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Nos coordonnées
                </span>
              </div>

              <!-- Horaires -->
              <div class="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 class="font-semibold text-slate-900 mb-4">Horaires d'ouverture</h3>
                <div class="space-y-3">
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Lundi - Jeudi</span>
                    <span class="text-slate-900 font-medium">08h00 - 17h00</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Vendredi</span>
                    <span class="text-slate-900 font-medium">08h00 - 16h00</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Samedi - Dimanche</span>
                    <span class="text-slate-900 font-medium">Fermé</span>
                  </div>
                </div>
                <div class="mt-4 pt-4 border-t border-slate-200">
                  <p class="text-sm text-slate-500 flex items-center gap-2">
                    <UIcon name="i-lucide-clock" class="w-4 h-4" />
                    Support technique disponible 24h/24
                  </p>
                </div>
              </div>

              <!-- Cartes d'information -->
              <div class="space-y-4">
                <div 
                  v-for="info in contactInfo" 
                  :key="info.id"
                  class="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow"
                >
                  <div class="flex items-start gap-4">
                    <!-- Icône -->
                    <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" :class="`bg-${info.color}/10`">
                      <UIcon :name="info.icon" class="w-6 h-6" :class="`text-${info.color}`" />
                    </div>

                    <!-- Contenu -->
                    <div class="flex-1">
                      <p class="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                        {{ info.label }}
                      </p>
                      
                      <a 
                        v-if="info.href" 
                        :href="info.href" 
                        class="text-slate-900 font-semibold hover:text-gnm-violet transition-colors block"
                      >
                        {{ info.value }}
                      </a>
                      
                      <div v-else>
                        <p class="text-slate-900 font-semibold">{{ info.value }}</p>
                        <p v-if="info.secondary" class="text-slate-600 text-sm mt-1">{{ info.secondary }}</p>
                        <p v-if="info.details" class="text-slate-500 text-sm mt-1">{{ info.details }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Carte -->
              <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div class="h-[250px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d1.2123155!3d6.1371555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c6b8f7b8b1%3A0x7b8b1f8b1f8b1f8b!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr"
                    width="100%"
                    height="100%"
                    style="border:0;"
                    allowfullscreen
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    title="Carte de localisation GNM"
                  />
                </div>
                <div class="p-4 bg-slate-50 border-t border-slate-200">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg bg-gnm-violet/10 flex items-center justify-center">
                        <UIcon name="i-lucide-map-pin" class="w-5 h-5 text-gnm-violet" />
                      </div>
                      <div>
                        <p class="font-semibold text-slate-900">GNM - Siège social</p>
                        <p class="text-sm text-slate-500">Lomé, Togo</p>
                      </div>
                    </div>
                    <a
                      href="https://maps.app.goo.gl/SkF6dFd8cZsq6Jb99"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2"
                    >
                      Itinéraire
                      <UIcon name="i-lucide-external-link" class="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* Animations */
@keyframes reveal-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-reveal-up {
  animation: reveal-up 0.8s ease-out forwards;
}

/* Styles pour le select */
select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.2em;
}
</style>