import { createCommunicationManager } from '~/services/communicationManager'

export function useSearch() {
  const manager = createCommunicationManager()
  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref('')
  const page = ref(1)
  const hasNext = ref(false)

  async function loadPage(requestedPage = 1) {
    loading.value = true
    error.value = ''

    try {
      const response = await manager.getMangaPage(requestedPage, query.value.trim())
      results.value = response.mangas
      hasNext.value = response.hasNext
      page.value = requestedPage
    } catch {
      results.value = []
      hasNext.value = false
      error.value = 'No se pudo cargar el catalogo.'
    } finally {
      loading.value = false
    }
  }

  async function search() {
    await loadPage(1)
  }

  async function changePage(nextPage) {
    if (nextPage < 1 || nextPage > page.value + 1 || (nextPage > page.value && !hasNext.value)) {
      return
    }
    await loadPage(nextPage)
  }

  return { query, results, loading, error, page, hasNext, loadPage, search, changePage }
}
