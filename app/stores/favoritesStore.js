import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  function hydrate() {
    if (import.meta.client) {
      const stored = localStorage.getItem('manga-vault-favorites')
      if (stored) favorites.value = JSON.parse(stored)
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
