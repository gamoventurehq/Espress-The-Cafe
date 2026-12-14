<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <section id="about" class="bg-paper text-ink">
    <div class="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:py-24">
      <!-- Editorial Section Lead across full measure -->
      <div class="grid grid-cols-1 gap-4 border-b border-rule-light pb-6 sm:pb-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <p class="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-dark sm:text-[11px]">
            <span class="h-px w-4 bg-copper-dark sm:w-5" aria-hidden="true" />
            <span>{{ cafe.about.eyebrow }}</span>
          </p>

          <h2
            class="mt-3 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
          >
            {{ cafe.about.heading }}
          </h2>
        </div>
      </div>

      <!-- Asymmetric Editorial Composition: Offset Portrait + Vertical Spec Rail + Body -->
      <div class="mt-7 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        <!-- Offset Portrait + Side Spec Rail grouped tightly on mobile & desktop -->
        <div class="grid grid-cols-12 items-end gap-4 lg:col-span-7 lg:gap-6">
          <div class="col-span-7 sm:col-span-7">
            <div class="border border-ink/20 bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(20,16,14,0.45)] sm:p-2">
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

          <dl class="col-span-5 flex flex-col divide-y divide-rule-light border-y-2 border-ink sm:col-span-5">
            <div
              v-for="highlight in cafe.about.highlights"
              :key="highlight.label"
              class="py-3 sm:py-4"
            >
              <dt class="text-[9px] font-semibold uppercase tracking-[0.2em] text-copper-dark sm:text-[10px]">
                {{ highlight.label }}
              </dt>
              <dd class="mt-1 text-[13px] font-semibold leading-snug text-ink sm:text-sm">
                {{ highlight.value }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Editorial Story Copy offset with clean copper rule -->
        <div class="space-y-4 border-l-2 border-copper-dark pl-4 text-[14.5px] leading-[1.68] text-ink-muted sm:space-y-5 sm:pl-6 sm:text-base lg:col-span-5 lg:pt-2">
          <p v-for="paragraph in cafe.about.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
