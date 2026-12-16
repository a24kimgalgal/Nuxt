# MangaVault

Aplicacion Nuxt para explorar mangas, consultar su ficha y guardar favoritos.

## Instalacion

Instala las dependencias con tu gestor de paquetes:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Servidor de desarrollo

Inicia el servidor de desarrollo en `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Produccion

Genera la aplicacion para produccion:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Previsualiza localmente la compilacion:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

## Estructura

```text
app/
  assets/css/       Estilos globales, actualmente en main.css
  components/
    manga/          Componentes de mangas
    search/         Componentes de busqueda
  composables/      Logica reutilizable de la interfaz
  layouts/          Estructura compartida de las paginas
  pages/            Rutas de Nuxt
  services/         Acceso a la API y normalizacion de datos
  stores/           Estado compartido con Pinia
public/             Archivos estaticos
```

La API de manga se configura en `nuxt.config.ts` mediante `runtimeConfig.public.apiBase`.
