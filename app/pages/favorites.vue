<script setup>
import MangaCard from '~/components/manga/MangaCard.vue'

useHead({ title: 'MangaVault - Favoritos' })

const favoritesStore = useFavoritesStore()
onMounted(() => favoritesStore.hydrate())
</script>

<template>
  <section class="section page-section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Mi biblioteca</p>
        <h1>Favoritos</h1>
      </div>
      <span class="count">{{ favoritesStore.favorites.length }} mangas</span>
    </div>

    <p v-if="favoritesStore.favorites.length === 0" class="empty-state">
      Todavia no tienes favoritos.
      <NuxtLink to="/search">Añade el primero</NuxtLink>
    </p>
    <div v-else class="manga-grid">
      <MangaCard v-for="manga in favoritesStore.favorites" :key="manga.mal_id" :manga="manga" />
    </div>
  </section>
</template>
