<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const poles = computed(() => [
  {
    id: 1,
    icon: 'i-lucide-server',
    title: t('services_section.poles.p1.title'),
    color: 'purple',
    description: t('services_section.poles.p1.desc'),
    features: [
      t('services_section.poles.p1.f1'),
      t('services_section.poles.p1.f2'),
      t('services_section.poles.p1.f3'),
      t('services_section.poles.p1.f4')
    ],
    to: localePath('/services#infrastructure')
  },
  {
    id: 2,
    icon: 'i-lucide-printer',
    title: t('services_section.poles.p2.title'),
    color: 'gold',
    description: t('services_section.poles.p2.desc'),
    features: [
      t('services_section.poles.p2.f1'),
      t('services_section.poles.p2.f2'),
      t('services_section.poles.p2.f3'),
      t('services_section.poles.p2.f4')
    ],
    to: localePath('/services#impression')
  },
  {
    id: 3,
    icon: 'i-lucide-shield',
    title: t('services_section.poles.p3.title'),
    color: 'blue',
    description: t('services_section.poles.p3.desc'),
    features: [
      t('services_section.poles.p3.f1'),
      t('services_section.poles.p3.f2'),
      t('services_section.poles.p3.f3'),
      t('services_section.poles.p3.f4')
    ],
    to: localePath('/services#securite')
  },
  {
    id: 4,
    icon: 'i-lucide-graduation-cap',
    title: t('services_section.poles.p4.title'),
    color: 'green',
    description: t('services_section.poles.p4.desc'),
    features: [
      t('services_section.poles.p4.f1'),
      t('services_section.poles.p4.f2'),
      t('services_section.poles.p4.f3'),
      t('services_section.poles.p4.f4')
    ],
    to: localePath('/services#formation')
  }
])
</script>

<template>
  <section id="services" class="py-24 bg-white dark:bg-neutral-950">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Section header -->
      <div class="text-center mb-16">
        <span class="inline-block text-sm font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 mb-3">{{ t('services_section.badge') }}</span>
        <h2 class="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white mb-4">
          {{ t('services_section.title') }} <span class="text-purple-gradient">{{ t('services_section.title_accent') }}</span>
        </h2>
        <p class="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto text-lg">
          {{ t('services_section.description') }}
        </p>
      </div>

      <!-- Poles grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="pole in poles"
          :key="pole.id"
          class="pole-card group"
          :class="`pole-${pole.color}`"
        >
          <!-- Top area -->
          <div class="flex items-start gap-4 mb-6">
            <div class="pole-icon" :class="`icon-bg-${pole.color}`">
              <UIcon :name="pole.icon" class="w-7 h-7" />
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-black text-neutral-900 dark:text-white group-hover:text-inherit transition-colors">
                {{ pole.title }}
              </h3>
            </div>
            <div class="pole-number" :class="`number-${pole.color}`">
              0{{ pole.id }}
            </div>
          </div>

          <!-- Description -->
          <p class="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed mb-6">
            {{ pole.description }}
          </p>

          <!-- Features list -->
          <ul class="flex flex-col gap-2 mb-8">
            <li
              v-for="feature in pole.features"
              :key="feature"
              class="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
            >
              <span class="feature-dot" :class="`dot-${pole.color}`" />
              {{ feature }}
            </li>
          </ul>

          <!-- CTA -->
          <NuxtLink
            :to="pole.to"
            class="pole-cta inline-flex items-center gap-2 text-sm font-bold transition-all duration-300"
            :class="`link-${pole.color}`"
          >
            {{ t('services_section.learn_more') }}
            <UIcon name="i-lucide-arrow-right" class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </NuxtLink>

          <!-- Decorative corner -->
          <div class="pole-corner" :class="`corner-${pole.color}`" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pole-card {
  position: relative;
  border-radius: 20px;
  padding: 24px;
  border: 2px solid transparent;
  background: #fafafa;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

@media (min-width: 640px) {
  .pole-card {
    border-radius: 24px;
    padding: 36px;
  }
}

.dark .pole-card {
  background: rgba(255, 255, 255, 0.03);
}

.pole-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

.pole-purple:hover { border-color: #800080; box-shadow: 0 20px 60px rgba(128, 0, 128, 0.15); }
.pole-gold:hover { border-color: #DAA520; box-shadow: 0 20px 60px rgba(218, 165, 32, 0.15); }
.pole-blue:hover { border-color: #2563EB; box-shadow: 0 20px 60px rgba(37, 99, 235, 0.12); }
.pole-green:hover { border-color: #16A34A; box-shadow: 0 20px 60px rgba(22, 163, 74, 0.12); }

.pole-icon {
  width: 56px; height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-bg-purple { background: rgba(128, 0, 128, 0.1); color: #800080; }
.icon-bg-gold { background: rgba(218, 165, 32, 0.12); color: #B8860B; }
.icon-bg-blue { background: rgba(37, 99, 235, 0.1); color: #2563EB; }
.icon-bg-green { background: rgba(22, 163, 74, 0.1); color: #16A34A; }

.pole-number {
  font-size: 48px;
  font-weight: 900;
  line-height: 1;
  opacity: 0.1;
  font-family: 'Arial Black', sans-serif;
}

.number-purple { color: #800080; }
.number-gold { color: #DAA520; }
.number-blue { color: #2563EB; }
.number-green { color: #16A34A; }

.feature-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot-purple { background: #800080; }
.dot-gold { background: #B8860B; }
.dot-blue { background: #2563EB; }
.dot-green { background: #16A34A; }

.link-purple { color: #800080; }
.link-gold { color: #B8860B; }
.link-blue { color: #2563EB; }
.link-green { color: #16A34A; }

.pole-corner {
  position: absolute;
  bottom: -40px;
  right: -40px;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  opacity: 0.05;
  transition: all 0.4s;
}

.pole-card:hover .pole-corner {
  opacity: 0.12;
  transform: scale(1.2);
}

.corner-purple { background: #800080; }
.corner-gold { background: #DAA520; }
.corner-blue { background: #2563EB; }
.corner-green { background: #16A34A; }

.text-purple-gradient {
  background: linear-gradient(135deg, #800080, #DAA520);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
