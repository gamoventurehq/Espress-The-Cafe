<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-copper focus:px-4 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-roast focus:outline-2 focus:outline-offset-2 focus:outline-ivory"
    >
      Skip to content
    </a>
    <SiteHeader />
    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
