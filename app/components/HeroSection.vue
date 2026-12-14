<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section class="mx-auto max-w-5xl px-6 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
    <div class="max-w-2xl">
      <p class="text-[11px] font-medium uppercase tracking-[0.22em] text-crema">
        {{ cafe.hero.eyebrow }}
      </p>

      <h1
        class="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-espresso sm:text-6xl"
      >
        {{ cafe.hero.headline }}
      </h1>

      <p class="mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg">
        {{ cafe.hero.description }}
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a
          :href="cafe.hero.ctaHref"
          class="inline-flex items-center gap-2 border-b border-espresso pb-1 text-sm font-medium text-espresso transition-colors duration-200 hover:border-crema hover:text-crema"
        >
          <span>{{ cafe.hero.ctaLabel }}</span>
          <span aria-hidden="true">&rarr;</span>
        </a>

        <span class="text-sm text-stone">
          Open daily &middot; {{ cafe.visit.addressLines[0] }}
        </span>
      </div>
    </div>

    <div class="mt-12 overflow-hidden rounded-sm bg-linen sm:mt-16">
      <img
        :src="cafe.hero.image"
        :alt="cafe.hero.imageAlt"
        class="aspect-[16/9] w-full object-cover object-center"
        fetchpriority="high"
      >
    </div>
  </section>
</template>
