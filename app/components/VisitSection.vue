<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="visit" class="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
    <div class="max-w-xl">
      <p class="text-[11px] font-medium uppercase tracking-[0.22em] text-crema">
        {{ cafe.visit.eyebrow }}
      </p>
      <h2
        class="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-espresso sm:text-4xl"
      >
        {{ cafe.visit.heading }}
      </h2>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-10 border-t border-rule pt-10 md:grid-cols-3 md:gap-12">
      <div>
        <h3 class="text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
          Location
        </h3>
        <address class="mt-4 not-italic text-[15px] leading-relaxed text-espresso">
          <div v-for="line in cafe.visit.addressLines" :key="line">
            {{ line }}
          </div>
        </address>
        <a
          :href="cafe.visit.directionsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex items-center gap-1.5 border-b border-espresso/50 pb-0.5 text-sm text-espresso transition-colors hover:border-crema hover:text-crema"
        >
          <span>Get Directions</span>
          <span aria-hidden="true">&#8599;</span>
        </a>
      </div>

      <div>
        <h3 class="text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
          Hours
        </h3>
        <dl class="mt-4 space-y-3 text-[15px]">
          <div
            v-for="row in cafe.visit.hours"
            :key="row.days"
            class="flex items-baseline justify-between gap-4 border-b border-rule pb-2.5 last:border-b-0 last:pb-0"
          >
            <dt class="text-stone">
              {{ row.days }}
            </dt>
            <dd class="shrink-0 tabular-nums text-espresso">
              {{ row.time }}
            </dd>
          </div>
        </dl>
      </div>

      <div>
        <h3 class="text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
          Contact
        </h3>
        <ul class="mt-4 space-y-2.5 text-[15px] text-espresso">
          <li>
            <a
              :href="`tel:${cafe.visit.phone.replace(/[^\d+]/g, '')}`"
              class="transition-colors hover:text-crema"
            >
              {{ cafe.visit.phone }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${cafe.visit.email}`"
              class="transition-colors hover:text-crema"
            >
              {{ cafe.visit.email }}
            </a>
          </li>
          <li class="pt-1 text-sm text-stone">
            Instagram &middot; {{ cafe.visit.instagram }}
          </li>
        </ul>
      </div>
    </div>

    <p class="mt-12 text-sm text-stone">
      {{ cafe.visit.note }}
    </p>
  </section>
</template>
