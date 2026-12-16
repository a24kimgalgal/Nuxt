import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])
  let hydrated = false

  function hydrate() {
    if (!import.meta.client || hydrated) {
      return
    }

    hydrated = true

    try {
      const stored = localStorage.getItem('manga-vault-favorites')
      if (!stored) return

      const parsed = JSON.parse(stored)
      if (!Array.isArray(parsed)) {
        throw new TypeError('El valor almacenado de favoritos no es una lista.')
      }

      favorites.value = parsed
    } catch (error) {
      console.error('No se pudieron recuperar los favoritos guardados.', error)
    }
  }

  function persist() {
    if (import.meta.client) {
      localStorage.setItem('manga-vault-favorites', JSON.stringify(favorites.value))
    }
  }

  function isFavorite(id) {
    return favorites.value.some(item => item.mal_id === id)
  }

  function toggleFavorite(item) {
    if (isFavorite(item.mal_id)) {
      favorites.value = favorites.value.filter(entry => entry.mal_id !== item.mal_id)
    } else {
      favorites.value.push(item)
    }
    persist()
  }

  return { favorites, hydrate, isFavorite, toggleFavorite }
})
