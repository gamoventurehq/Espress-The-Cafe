<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="about" class="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-5">
        <div class="overflow-hidden rounded-sm bg-linen">
          <img
            :src="cafe.about.image"
            :alt="cafe.about.imageAlt"
            class="aspect-[3/4] w-full object-cover object-center"
            loading="lazy"
          >
        </div>
      </div>

      <div class="lg:col-span-7">
        <p class="text-[11px] font-medium uppercase tracking-[0.22em] text-crema">
          {{ cafe.about.eyebrow }}
        </p>

        <h2
          class="mt-4 font-serif text-3xl font-normal leading-[1.15] tracking-tight text-espresso sm:text-4xl"
        >
          {{ cafe.about.heading }}
        </h2>

        <div class="mt-6 space-y-5 text-[15px] leading-relaxed text-stone sm:text-base">
          <p v-for="paragraph in cafe.about.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>

        <dl class="mt-10 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-3">
          <div v-for="highlight in cafe.about.highlights" :key="highlight.label">
            <dt class="text-[11px] uppercase tracking-[0.18em] text-stone">
              {{ highlight.label }}
            </dt>
            <dd class="mt-1.5 text-sm font-medium text-espresso">
              {{ highlight.value }}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
