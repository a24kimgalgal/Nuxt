<script setup>
import MangaCard from '~/components/manga/MangaCard.vue'
import SearchBar from '~/components/search/SearchBar.vue'

useHead({ title: 'MangaVault - Buscar' })

const { query, results, loading, error, page, hasNext, loadPage, search, changePage } = useMangaSearch()

await loadPage()
</script>

<template>
  <section class="section page-section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Explorar</p>
        <h1>Buscar mangas</h1>
      </div>
    </div>

    <SearchBar v-model="query" @search="search" />

    <p v-if="loading" class="status">Buscando...</p>
    <p v-else-if="error" class="status status-error">{{ error }}</p>
    <p v-else-if="results.length === 0" class="status">
      {{ query ? 'No se encontraron mangas con ese nombre.' : 'No hay mangas para mostrar.' }}
    </p>
    <template v-else>
      <div class="section-heading results-heading">
        <h2>{{ query ? `Resultados: ${query}` : 'Catalogo de mangas' }}</h2>
      </div>
      <div class="manga-grid">
        <MangaCard v-for="manga in results" :key="manga.mal_id" :manga="manga" />
      </div>
      <nav class="pagination" aria-label="Paginas del catalogo">
        <button type="button" :disabled="page === 1 || loading" @click="changePage(page - 1)">
          Anterior
        </button>
        <span>Pagina {{ page }}</span>
        <button type="button" :disabled="!hasNext || loading" @click="changePage(page + 1)">
          Siguiente
        </button>
      </nav>
    </template>
  </section>
</template>
