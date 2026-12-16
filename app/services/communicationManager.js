import axios from 'axios'

export function createCommunicationManager() {
  const config = useRuntimeConfig()
  const api = axios.create({
    baseURL: config.public.apiBase,
    timeout: 15000,
    headers: {
      Accept: 'application/vnd.api+json'
    }
  })

  function normalizeManga(entry) {
    const attributes = entry.attributes
    const poster = attributes.posterImage
    const titles = attributes.titles || {}

    return {
      mal_id: Number(entry.id),
      title: attributes.canonicalTitle || titles.en || titles.en_jp || 'Titulo desconocido',
      title_japanese: titles.ja_jp || '',
      images: {
        jpg: {
          large_image_url: poster?.large || poster?.original || poster?.medium || '',
          image_url: poster?.small || poster?.tiny || ''
        }
      },
      score: attributes.averageRating
        ? Number((Number(attributes.averageRating) / 10).toFixed(1))
        : null,
      status: attributes.status,
      chapters: attributes.chapterCount,
      synopsis: attributes.synopsis || attributes.description || ''
    }
  }

  async function getTopManga() {
    const response = await api.get('/trending/manga', {
      params: { 'page[limit]': 12 }
    })
    return response.data.data.map(normalizeManga)
  }

  async function getMangaPage(page = 1, query = '') {
    const params = {
      'page[limit]': 12,
      'page[offset]': (page - 1) * 12,
      sort: '-userCount'
    }

    if (query) {
      params['filter[text]'] = query
    }

    const response = await api.get('/manga', {
      params
    })
    return {
      mangas: response.data.data.map(normalizeManga),
      hasNext: Boolean(response.data.links?.next)
    }
  }

  async function getItemById(id) {
    const response = await api.get(`/manga/${encodeURIComponent(id)}`)
    return normalizeManga(response.data.data)
  }

  return { getTopManga, getMangaPage, getItemById }
}
