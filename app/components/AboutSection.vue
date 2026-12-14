<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="about" class="bg-paper text-ink">
    <div class="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-5">
          <div class="border border-ink/20 bg-white p-2 shadow-[0_20px_44px_-28px_rgba(20,16,14,0.45)]">
            <div class="overflow-hidden bg-paper-tint">
              <img
                :src="cafe.about.image"
                :alt="cafe.about.imageAlt"
                class="photo-grade aspect-[3/4] w-full object-cover object-center"
                loading="lazy"
              >
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <p class="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper-dark">
            <span class="h-px w-5 bg-copper-dark" aria-hidden="true" />
            <span>{{ cafe.about.eyebrow }}</span>
          </p>

          <h2
            class="mt-4 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
          >
            {{ cafe.about.heading }}
          </h2>

          <div class="mt-6 space-y-5 text-[15px] leading-[1.7] text-ink-muted sm:text-base">
            <p v-for="paragraph in cafe.about.paragraphs" :key="paragraph">
              {{ paragraph }}
            </p>
          </div>

          <dl class="mt-10 grid grid-cols-1 gap-6 border-t-2 border-ink pt-7 sm:grid-cols-3">
            <div v-for="highlight in cafe.about.highlights" :key="highlight.label" class="border-l border-rule-light pl-4 first:border-l-0 first:pl-0 sm:border-l sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
              <dt class="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-dark">
                {{ highlight.label }}
              </dt>
              <dd class="mt-1.5 text-sm font-semibold text-ink">
                {{ highlight.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
