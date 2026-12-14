<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section class="flex min-h-[calc(100svh-3.25rem)] items-center border-b border-rule-dark bg-roast text-ivory sm:min-h-0 sm:block">
    <div class="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:pt-12 sm:pb-16 lg:py-16">
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-12">
        <!-- Headline + Editorial Framing -->
        <div class="lg:col-span-6">
          <p class="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper sm:text-[11px]">
            <span class="h-px w-4 bg-copper sm:w-5" aria-hidden="true" />
            <span>{{ cafe.hero.eyebrow }}</span>
          </p>

          <h1
            class="mt-2.5 font-display text-[2.15rem] font-medium leading-[1.02] tracking-[-0.025em] text-ivory sm:mt-4 sm:text-5xl lg:text-[4rem]"
          >
            {{ cafe.hero.headline }}
          </h1>

          <!-- Mobile framed centerpiece positioned between headline and CTA/info dock -->
          <div class="mt-4 border border-ivory/15 bg-roast-elevated p-1.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] lg:hidden">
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

          <p class="mt-3.5 max-w-lg text-[13.5px] leading-[1.55] text-sand sm:mt-5 sm:text-base sm:leading-[1.65]">
            {{ cafe.hero.description }}
          </p>

          <div class="mt-4 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-5">
            <a
              :href="cafe.hero.ctaHref"
              class="inline-flex w-full items-center justify-between bg-copper px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-roast transition-colors duration-200 hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper sm:w-auto sm:justify-center sm:gap-3"
            >
              <span>{{ cafe.hero.ctaLabel }}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <span class="hidden text-xs font-medium tracking-[0.04em] text-sand sm:inline">
              Open at 7 AM &middot; {{ cafe.visit.addressLines[0] }}
            </span>
          </div>

          <!-- Compact Hours & Location Dock above the fold -->
          <dl class="mt-4 grid grid-cols-2 divide-x divide-rule-dark border-y border-rule-dark py-2.5 sm:mt-8 sm:py-3.5">
            <div class="pr-3 sm:pr-5">
              <dt class="text-[9px] font-semibold uppercase tracking-[0.2em] text-copper sm:text-[10px]">
                {{ cafe.visit.hours[0].days }}
              </dt>
              <dd class="mt-0.5 text-[12px] font-medium tabular-nums text-ivory sm:text-sm">
                {{ cafe.visit.hours[0].time }}
              </dd>
            </div>
            <div class="pl-3 sm:pl-5">
              <dt class="text-[9px] font-semibold uppercase tracking-[0.2em] text-copper sm:text-[10px]">
                {{ cafe.visit.addressLines[1] }}
              </dt>
              <dd class="mt-0.5 text-[12px] font-medium text-ivory sm:text-sm">
                {{ cafe.visit.addressLines[0] }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Desktop Asymmetric Feature Visual -->
        <div class="hidden lg:col-span-6 lg:block">
          <div class="border border-ivory/15 bg-roast-elevated p-2 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]">
            <div class="relative overflow-hidden bg-roast-soft">
              <img
                :src="cafe.hero.image"
                :alt="cafe.hero.imageAlt"
                class="photo-grade aspect-[4/3] w-full object-cover object-center"
                fetchpriority="high"
              >
              <div
                class="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
