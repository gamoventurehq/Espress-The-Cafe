<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="visit" class="bg-paper text-ink">
    <div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-dark sm:text-[11px]">
            <span class="h-px w-4 bg-copper-dark sm:w-5" aria-hidden="true" />
            <span>{{ cafe.visit.eyebrow }}</span>
          </p>
          <h2
            class="mt-2.5 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
          >
            {{ cafe.visit.heading }}
          </h2>
        </div>

        <p class="max-w-sm text-[13.5px] leading-relaxed text-ink-muted sm:text-right sm:text-sm">
          {{ cafe.visit.note }}
        </p>
      </div>

      <!-- Structured 2-Panel Hospitality Directory Card -->
      <div class="mt-7 grid grid-cols-1 border-2 border-ink bg-white md:mt-10 md:grid-cols-12">
        <!-- Hours Panel -->
        <div class="border-b border-ink/20 bg-paper-tint/70 p-5 sm:p-8 md:col-span-5 md:border-r md:border-b-0">
          <h3 class="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
            Hours
          </h3>
          <dl class="mt-4 divide-y divide-rule-light text-[14px] sm:text-[15px]">
            <div
              v-for="row in cafe.visit.hours"
              :key="row.days"
              class="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <dt class="text-ink-muted">
                {{ row.days }}
              </dt>
              <dd class="shrink-0 font-semibold tabular-nums text-ink">
                {{ row.time }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Location & Contact Split Panel -->
        <div class="grid grid-cols-1 divide-y divide-rule-light sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:col-span-7">
          <div class="flex flex-col justify-between p-5 sm:p-8">
            <div>
              <h3 class="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
                Location
              </h3>
              <address class="mt-3 not-italic text-[14.5px] font-medium leading-relaxed text-ink sm:text-[15px]">
                <div v-for="line in cafe.visit.addressLines" :key="line">
                  {{ line }}
                </div>
              </address>
            </div>

            <a
              :href="cafe.visit.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-5 inline-flex w-full items-center justify-between border border-ink bg-ink px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-200 hover:border-copper-dark hover:bg-copper-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark sm:w-auto sm:justify-center sm:gap-2"
            >
              <span>Get Directions</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <div class="p-5 sm:p-8">
            <h3 class="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
              Contact
            </h3>
            <ul class="mt-3 space-y-2.5 text-[14.5px] font-medium text-ink sm:text-[15px]">
              <li>
                <a
                  :href="`tel:${cafe.visit.phone.replace(/[^\d+]/g, '')}`"
                  class="inline-block border-b border-ink/30 pb-0.5 transition-colors hover:border-copper-dark hover:text-copper-dark"
                >
                  {{ cafe.visit.phone }}
                </a>
              </li>
              <li>
                <a
                  :href="`mailto:${cafe.visit.email}`"
                  class="inline-block break-all border-b border-ink/30 pb-0.5 transition-colors hover:border-copper-dark hover:text-copper-dark"
                >
                  {{ cafe.visit.email }}
                </a>
              </li>
              <li class="pt-1 text-xs font-medium tracking-[0.04em] text-ink-muted">
                Instagram &middot; {{ cafe.visit.instagram }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
