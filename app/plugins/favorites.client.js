import { useFavoritesStore } from '~/stores/favoritesStore'

export default defineNuxtPlugin((nuxtApp) => {
  const favoritesStore = useFavoritesStore(nuxtApp.$pinia)
  nuxtApp.hook('app:mounted', () => favoritesStore.hydrate())
})
