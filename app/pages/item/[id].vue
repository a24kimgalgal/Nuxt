<script setup>
import { createMangaApi, getMangaApiErrorMessage } from '~/services/mangaApi'

const route = useRoute()
const manager = createMangaApi()
const { data: manga, pending, error } = await useAsyncData(`manga-${route.params.id}`, () =>
  manager.getItemById(route.params.id)
)

const favorites = useFavoritesStore()

watchEffect(() => {
  if (manga.value) useHead({ title: `${manga.value.title} - MangaVault` })
})

function coverUrl() {
  return manga.value?.images?.jpg?.large_image_url || manga.value?.images?.jpg?.image_url
}
</script>

<template>
  <section class="detail-section">
    <p v-if="pending" class="status">Cargando manga...</p>
    <p v-else-if="error" class="status status-error">
      {{ getMangaApiErrorMessage(error, 'No se pudo cargar la ficha del manga.') }}
    </p>
    <p v-else-if="!manga" class="status status-error">No se encontro este manga.</p>
    <div v-else class="detail-layout">
      <div class="detail-cover">
        <img :src="coverUrl()" :alt="manga.title">
      </div>
      <div class="detail-copy">
        <p class="eyebrow">Ficha del manga</p>
        <h1>{{ manga.title }}</h1>
        <p v-if="manga.title_japanese" class="subtitle">{{ manga.title_japanese }}</p>
        <div class="detail-stats">
          <span>★ {{ manga.score || '-' }}</span>
          <span>{{ manga.status || '-' }}</span>
          <span>{{ manga.chapters ? `${manga.chapters} capitulos` : 'Capitulos desconocidos' }}</span>
        </div>
        <p class="synopsis">{{ manga.synopsis || 'Sinopsis no disponible.' }}</p>
        <button
          class="primary-button"
          type="button"
          @click="favorites.toggleFavorite(manga)"
        >
          {{ favorites.isFavorite(manga.mal_id) ? 'Quitar de favoritos' : 'Añadir a favoritos' }}
        </button>
      </div>
    </div>
  </section>
</template>
