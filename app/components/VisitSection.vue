<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="visit" class="bg-paper text-ink">
    <div class="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
      <div class="max-w-xl">
        <p class="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-dark">
          <span class="h-px w-5 bg-copper-dark" aria-hidden="true" />
          <span>{{ cafe.visit.eyebrow }}</span>
        </p>
        <h2
          class="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
        >
          {{ cafe.visit.heading }}
        </h2>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-10 border-t-2 border-ink pt-10 md:grid-cols-3 md:gap-12">
        <div>
          <h3 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
            Location
          </h3>
          <address class="mt-4 not-italic text-[15px] font-medium leading-relaxed text-ink">
            <div v-for="line in cafe.visit.addressLines" :key="line">
              {{ line }}
            </div>
          </address>
          <a
            :href="cafe.visit.directionsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex items-center gap-2 border border-ink bg-transparent px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark"
          >
            <span>Get Directions</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>

        <div>
          <h3 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
            Hours
          </h3>
          <dl class="mt-4 space-y-3 text-[15px]">
            <div
              v-for="row in cafe.visit.hours"
              :key="row.days"
              class="flex items-baseline justify-between gap-4 border-b border-rule-light pb-2.5 last:border-b-0 last:pb-0"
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

        <div>
          <h3 class="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
            Contact
          </h3>
          <ul class="mt-4 space-y-3 text-[15px] font-medium text-ink">
            <li>
              <a
                :href="`tel:${cafe.visit.phone.replace(/[^\d+]/g, '')}`"
                class="border-b border-ink/30 pb-0.5 transition-colors hover:border-copper-dark hover:text-copper-dark"
              >
                {{ cafe.visit.phone }}
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${cafe.visit.email}`"
                class="border-b border-ink/30 pb-0.5 transition-colors hover:border-copper-dark hover:text-copper-dark"
              >
                {{ cafe.visit.email }}
              </a>
            </li>
            <li class="pt-1 text-sm font-normal text-ink-muted">
              Instagram &middot; {{ cafe.visit.instagram }}
            </li>
          </ul>
        </div>
      </div>

      <p class="mt-12 border-l-2 border-ink pl-4 text-sm text-ink-muted">
        {{ cafe.visit.note }}
      </p>
    </div>
  </section>
</template>
