<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section class="border-b border-rule-dark bg-roast text-ivory">
    <div class="mx-auto max-w-5xl px-6 pt-9 pb-14 sm:px-8 sm:pt-18 sm:pb-24">
      <div class="max-w-2xl">
        <p class="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
          <span class="h-px w-5 bg-copper" aria-hidden="true" />
          <span>{{ cafe.hero.eyebrow }}</span>
        </p>

        <h1
          class="mt-4 font-display text-[2.5rem] font-medium leading-[1.03] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-[4.25rem]"
        >
          {{ cafe.hero.headline }}
        </h1>

        <p class="mt-4 max-w-xl text-[15px] leading-[1.65] text-sand sm:mt-6 sm:text-lg">
          {{ cafe.hero.description }}
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-9">
          <a
            :href="cafe.hero.ctaHref"
            class="inline-flex items-center gap-3 bg-copper px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-roast transition-colors duration-200 hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
          >
            <span>{{ cafe.hero.ctaLabel }}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>

          <span class="text-xs font-medium tracking-[0.04em] text-sand sm:border-l sm:border-rule-dark sm:pl-4 sm:text-sm">
            Open daily &middot; {{ cafe.visit.addressLines[0] }}
          </span>
        </div>
      </div>

      <div class="mt-9 border border-ivory/15 bg-roast-elevated p-1.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.75)] sm:mt-14 sm:p-2">
        <div class="relative overflow-hidden bg-roast-soft">
          <img
            :src="cafe.hero.image"
            :alt="cafe.hero.imageAlt"
            class="photo-grade aspect-[16/9] w-full object-cover object-center"
            fetchpriority="high"
          >
          <div
            class="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  </section>
</template>
