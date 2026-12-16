<template>
  <div class="app-shell">
    <header class="topbar">
      <NuxtLink to="/" class="brand" aria-label="Ir al inicio">
        <span class="brand-mark">MV</span>
        <span>MangaVault</span>
      </NuxtLink>

      <nav class="main-nav" aria-label="Navegacion principal">
        <NuxtLink to="/">Inicio</NuxtLink>
        <NuxtLink to="/search">Buscar</NuxtLink>
        <NuxtLink to="/favorites">Favoritos</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="footer">
      <span>MangaVault</span>
      <span>Tu biblioteca shonen</span>
    </footer>
  </div>
</template>
