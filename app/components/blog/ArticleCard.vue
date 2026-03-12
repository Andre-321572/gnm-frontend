<script setup lang="ts">
import type { Article } from '~/data/articles'

const props = defineProps<{
  article: any
  featured?: boolean
  compact?: boolean
}>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const formatDate = (d: string) => {
  if (!d) return '-'
  return new Date(d).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })
}

const categoryColors: Record<string, string> = {
  purple: 'cat-purple', blue: 'cat-blue', gold: 'cat-gold',
  green: 'cat-green', teal: 'cat-teal', orange: 'cat-orange',
}
</script>

<template>
  <!-- FEATURED / LARGE CARD -->
  <div v-if="featured" class="featured-card group">
    <!-- Cover image -->
    <div class="featured-cover bg-neutral-100 dark:bg-neutral-800">
      <img v-if="article.thumbnail" :src="article.thumbnail" class="absolute inset-0 w-full h-full object-cover" />
      <div class="featured-cover-overlay" />
      <!-- Category badge -->
      <div class="absolute top-6 left-6">
        <span class="featured-cat-badge bg-orange-500 text-white">
          <UIcon name="i-lucide-tag" class="w-3.5 h-3.5" />
          {{ article.category?.name || 'Blog' }}
        </span>
      </div>
      <!-- Featured label -->
      <div class="absolute top-6 right-6">
        <span class="featured-label">⭐ {{ t('blog_card.featured') }}</span>
      </div>
      <!-- Date -->
      <div class="absolute bottom-6 left-6 flex items-center gap-2 text-white/80 text-sm">
        <UIcon name="i-lucide-calendar" class="w-4 h-4" />
        {{ formatDate(article.created_at || article.published_at) }}
      </div>
    </div>

    <!-- Content -->
    <div class="featured-content">
      <div class="flex items-center gap-3 mb-4">
        <div class="author-avatar-sm">{{ article.author?.name?.charAt(0) || 'A' }}</div>
        <div>
          <p class="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-tighter">{{ article.author?.name || 'GNM Admin' }}</p>
        </div>
      </div>

      <NuxtLink :to="localePath(`/blog/${article.slug}`)">
        <h3 class="featured-title">{{ article.title }}</h3>
      </NuxtLink>

      <p class="featured-excerpt">{{ article.excerpt }}</p>

      <div class="flex items-center justify-between mt-6">
        <div class="flex flex-wrap gap-1.5">
          <span class="tag-pill">#{{ article.category?.name || 'GNM' }}</span>
        </div>
        <NuxtLink :to="localePath(`/blog/${article.slug}`)" class="read-more-link group/link">
          {{ t('blog_card.read_article') }}
          <UIcon name="i-lucide-arrow-right" class="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </NuxtLink>
      </div>
    </div>
  </div>

  <!-- STANDARD CARD -->
  <div v-else class="article-card group" :class="{ compact }">
    <!-- Cover -->
    <NuxtLink :to="localePath(`/blog/${article.slug}`)" class="block article-cover-wrapper">
      <div class="article-cover bg-neutral-100 dark:bg-neutral-800 relative">
        <img v-if="article.thumbnail" :src="article.thumbnail" class="absolute inset-0 w-full h-full object-cover" />
        <div class="article-cover-overlay opacity-40 group-hover:opacity-20 transition-opacity" />
        <!-- Date overlay -->
        <div class="absolute bottom-3 right-3 flex items-center gap-1 text-white/90 text-[10px] font-bold">
          <UIcon name="i-lucide-calendar" class="w-3 h-3" />
          {{ formatDate(article.created_at || article.published_at) }}
        </div>
      </div>
    </NuxtLink>

    <!-- Content -->
    <div class="article-content">
      <!-- Category & date -->
      <div class="flex items-center justify-between mb-3">
        <span class="cat-badge bg-orange-500/10 text-orange-600">
          {{ article.category?.name || 'GNM' }}
        </span>
      </div>

      <!-- Title -->
      <NuxtLink :to="localePath(`/blog/${article.slug}`)">
        <h3 class="article-title">{{ article.title }}</h3>
      </NuxtLink>

      <!-- Excerpt (hidden in compact) -->
      <p v-if="!compact" class="article-excerpt">{{ article.excerpt.slice(0, 100) }}...</p>

      <!-- Footer -->
      <div class="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <div class="flex items-center gap-2">
          <div class="author-avatar-xs">{{ article.author?.name?.charAt(0) || 'A' }}</div>
          <span class="text-xs text-neutral-500 font-bold uppercase tracking-widest text-[9px]">{{ article.author?.name || 'Admin' }}</span>
        </div>
        <NuxtLink :to="localePath(`/blog/${article.slug}`)" class="text-xs font-black text-purple-600 hover:underline flex items-center gap-1">
          {{ t('blog_card.read') }}
          <UIcon name="i-lucide-arrow-right" class="w-3 h-3" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* FEATURED */
.featured-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: 24px;
  overflow: hidden;
  background: white;
  border: 1.5px solid rgba(0,0,0,0.06);
  transition: all 0.3s;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
}
.dark .featured-card {
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.07);
}
.featured-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.12);
}

@media (max-width: 768px) {
  .featured-card { grid-template-columns: 1fr; }
}

.featured-cover {
  min-height: 280px;
  position: relative;
}

.featured-cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.1));
}

.featured-cat-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.featured-label {
  font-size: 11px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(8px);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
}

.featured-content {
  padding: 32px;
  display: flex;
  flex-direction: column;
}

.featured-title {
  font-size: 22px;
  font-weight: 900;
  line-height: 1.3;
  color: #111827;
  margin-bottom: 12px;
  transition: color 0.2s;
}
.dark .featured-title { color: #F9FAFB; }
.featured-title:hover { color: #800080; }

.featured-excerpt {
  font-size: 14px;
  color: #6B7280;
  line-height: 1.7;
  flex: 1;
}

.author-avatar-sm {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #800080, #9B30FF);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 11px;
  font-weight: 900;
  flex-shrink: 0;
}

.author-avatar-xs {
  width: 26px; height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, #800080, #9B30FF);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 9px;
  font-weight: 900;
  flex-shrink: 0;
}

.tag-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(128,0,128,0.08);
  color: #800080;
}

.read-more-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 800;
  color: #800080;
  text-decoration: none;
  transition: color 0.2s;
  flex-shrink: 0;
}

/* STANDARD CARD */
.article-card {
  background: white;
  border-radius: 20px;
  border: 1.5px solid rgba(0,0,0,0.06);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s;
}
.dark .article-card {
  background: rgba(255,255,255,0.03);
  border-color: rgba(255,255,255,0.07);
}
.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.1);
  border-color: rgba(128,0,128,0.15);
}

.article-cover-wrapper { overflow: hidden; }

.article-cover {
  height: 160px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.4s;
}
.article-card:hover .article-cover { transform: scale(1.04); }

.article-cover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.25);
}

.cover-icon-circle {
  width: 52px; height: 52px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.article-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cat-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 999px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.article-title {
  font-size: 15px;
  font-weight: 900;
  color: #111827;
  line-height: 1.4;
  margin-bottom: 8px;
  transition: color 0.2s;
}
.dark .article-title { color: #F9FAFB; }
.article-title:hover { color: #800080; }

.article-excerpt {
  font-size: 12px;
  color: #6B7280;
  line-height: 1.6;
  flex: 1;
}

/* Category badge colors */
.cat-purple { background: rgba(128,0,128,0.1); color: #800080; }
.cat-blue { background: rgba(37,99,235,0.1); color: #2563EB; }
.cat-gold { background: rgba(218,165,32,0.12); color: #B8860B; }
.cat-green { background: rgba(22,163,74,0.1); color: #16A34A; }
.cat-teal { background: rgba(13,148,136,0.1); color: #0D9488; }
.cat-orange { background: rgba(234,88,12,0.1); color: #EA580C; }
</style>
