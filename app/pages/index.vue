<script setup>
import MangaCard from '~/components/manga/MangaCard.vue'
import { createMangaApi, getMangaApiErrorMessage } from '~/services/mangaApi'

useHead({ title: 'MangaVault - Inicio' })

const manager = createMangaApi()
const { data: mangas, pending, error } = await useAsyncData('top-manga', () => manager.getTopManga())
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Biblioteca manga</p>
      <h1>Encuentra tu siguiente <span>aventura</span></h1>
      <p>Explora mangas populares y guarda los tuyos en favoritos.</p>
      <NuxtLink to="/search" class="primary-button">Buscar mangas</NuxtLink>
    </div>
    <div class="hero-panel" aria-hidden="true">
      <div class="speed-lines"></div>
      <div class="hero-number">最強</div>
    </div>
  </section>

  <section class="section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Tendencias</p>
        <h2>Populares ahora</h2>
      </div>
      <NuxtLink to="/search">Ver todos →</NuxtLink>
    </div>

    <p v-if="pending" class="status">Cargando mangas...</p>
    <p v-else-if="error" class="status status-error">
      {{ getMangaApiErrorMessage(error, 'No se pudieron cargar los mangas.') }}
    </p>
    <div v-else class="manga-grid">
      <MangaCard v-for="manga in mangas" :key="manga.mal_id" :manga="manga" />
    </div>
  </section>
</template>
