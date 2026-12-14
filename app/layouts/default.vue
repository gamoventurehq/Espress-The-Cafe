<template>
  <div class="min-h-screen flex flex-col bg-cream text-espresso">
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
