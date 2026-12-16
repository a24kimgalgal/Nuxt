<script setup>
defineProps({
  manga: { type: Object, required: true }
})

const favorites = useFavoritesStore()

function imageUrl(manga) {
  return manga.images?.jpg?.large_image_url || manga.images?.jpg?.image_url
}
</script>

<template>
  <article class="manga-card">
    <NuxtLink :to="`/item/${manga.mal_id}`" class="manga-cover">
      <img :src="imageUrl(manga)" :alt="manga.title" loading="lazy">
    </NuxtLink>
    <div class="manga-card-body">
      <NuxtLink :to="`/item/${manga.mal_id}`">
        <h3>{{ manga.title }}</h3>
      </NuxtLink>
      <div class="manga-meta">
        <span>{{ manga.score ? `★ ${manga.score}` : 'Sin puntuacion' }}</span>
        <button
          class="favorite-button"
          type="button"
          :class="{ active: favorites.isFavorite(manga.mal_id) }"
          :aria-label="favorites.isFavorite(manga.mal_id) ? 'Quitar de favoritos' : 'Añadir a favoritos'"
          @click="favorites.toggleFavorite(manga)"
        >
          {{ favorites.isFavorite(manga.mal_id) ? '♥' : '♡' }}
        </button>
      </div>
    </div>
  </article>
</template>
