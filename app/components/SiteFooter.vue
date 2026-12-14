<script setup lang="ts">
import { cafe } from '~/data/cafe'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t-2 border-copper bg-roast text-sand">
    <div class="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
      <div class="flex items-center justify-between gap-4 border-b border-rule-dark pb-4">
        <div class="inline-flex items-baseline gap-2.5">
          <span class="font-display text-lg font-semibold tracking-[-0.015em] text-ivory">
            {{ cafe.name }}
          </span>
          <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
            {{ cafe.subtitle }}
          </span>
        </div>

        <a
          href="#top"
          aria-label="Back to top"
          class="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-ivory/25 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-[border-color,color,transform] duration-200 hover:border-copper hover:text-copper active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        >
          Top &uarr;
        </a>
      </div>

      <div class="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-sand">
        <span>
          &copy; {{ currentYear }} {{ cafe.name }}, {{ cafe.subtitle }}
        </span>
        <span>
          {{ cafe.visit.addressLines[0] }} &middot; {{ cafe.visit.addressLines[2] }}
        </span>
      </div>
    </div>
  </footer>
</template>
