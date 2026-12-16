# MangaVault

Aplicació web desenvolupada amb Nuxt per descobrir manga, cercar títols, consultar-ne la fitxa i mantenir una llista de favorits.

## Temàtica i API

L'aplicació mostra manga popular i permet cercar al catàleg, veure informació detallada i desar o eliminar favorits.

Les dades provenen de l'API pública de [Kitsu](https://kitsu.docs.apiary.io/), una API JSON:API. La URL base és `https://kitsu.io/api/edge` i es configura a `runtimeConfig.public.apiBase` dins de `nuxt.config.ts`. S'utilitzen els recursos de tendències (`/trending/manga`) i manga (`/manga`, incloent-hi cerca i paginació, i `/manga/:id` per a la fitxa).

## Instal·lació i execució

Cal tenir Node.js i npm instal·lats. Des de l'arrel del projecte:

```bash
npm install
```

Inicia el servidor de desenvolupament a `http://localhost:3000`:

```bash
npm run dev
```

Per crear una compilació de producció:

```bash
npm run build
```

Per generar una versió estàtica:

```bash
npm run generate
```

Per previsualitzar la compilació de producció:

```bash
npm run preview
```

## Estructura de carpetes

```text
app/
  app.vue           Punt d'entrada de la interfície
  assets/css/       Estils globals (main.css)
  components/
    manga/          Components relacionats amb manga
    search/         Components de cerca
  composables/      Lògica reutilitzable de la interfície
  layouts/          Estructura compartida de les pàgines
  pages/            Pàgines i rutes de Nuxt
  services/         Comunicació amb l'API i normalització de dades
  stores/           Estat compartit amb Pinia
public/             Fitxers estàtics servits directament
```

## Responsabilitats de la lògica

- **CommunicationManager / servei d'API**: aquesta responsabilitat és al fitxer `app/services/mangaApi.js`, mitjançant `createMangaApi()`. Configura Axios amb la URL base, consulta els recursos de Kitsu, transforma les respostes al format de manga de la interfície i converteix errors HTTP o de connexió en missatges comprensibles.
- **Composables**: `app/composables/useMangaSearch.js` encapsula l'estat i el comportament de la cerca: consulta, resultats, càrrega, errors i paginació. Així, la pàgina de cerca delega aquesta lògica reutilitzable.
- **Pinia**: `app/stores/favoritesStore.js` centralitza els favorits i les operacions per consultar-los, afegir-los o eliminar-los. Els desa a `localStorage` i els recupera globalment després de muntar la interfície al client, mitjançant el plugin `app/plugins/favorites.client.js`.

## Ús de `useAsyncData()`

`useAsyncData()` s'utilitza a `app/pages/index.vue` per carregar el manga popular i a `app/pages/item/[id].vue` per obtenir la fitxa del manga sol·licitat. En tots dos casos, la càrrega és asíncrona i la interfície fa servir els estats `pending` i `error` per mostrar càrrega o errors.

Nuxt integra aquestes peticions amb el cicle de renderització del servidor i la hidratació del client, evitant tornar a executar immediatament la mateixa càrrega en hidratar la pàgina. A la cerca s'utilitza el composable perquè les peticions depenen de les accions de l'usuari i de la paginació.
