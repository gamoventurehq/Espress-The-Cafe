<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cafe } from '~/data/cafe'

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!sectionRef.value) return
  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Never leave Visit stuck invisible if visitor jumps straight to #visit
      const headEl = sectionRef.value?.querySelector<HTMLElement>('.visit-head')
      if (headEl && headEl.getBoundingClientRect().top > window.innerHeight * 0.95) {
        gsap.from('.visit-head-item', {
          opacity: 0,
          y: 16,
          duration: 0.48,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headEl,
            start: 'top 95%',
            once: true,
          },
        })
      }

      const cardEl = sectionRef.value?.querySelector<HTMLElement>('.visit-card')
      if (cardEl && cardEl.getBoundingClientRect().top > window.innerHeight * 0.95) {
        gsap.from(cardEl, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: cardEl,
            start: 'top 96%',
            once: true,
          },
        })
      }
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section id="visit" ref="sectionRef" aria-labelledby="visit-heading" class="bg-paper text-ink">
    <div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
      <div class="visit-head flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="visit-head-item inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper-dark">
            <span class="h-px w-4 bg-copper-dark sm:w-5" aria-hidden="true" />
            <span>{{ cafe.visit.eyebrow }}</span>
          </p>
          <h2
            id="visit-heading"
            class="visit-head-item mt-2.5 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
          >
            {{ cafe.visit.heading }}
          </h2>
        </div>

        <p class="visit-head-item max-w-sm text-[14px] leading-relaxed text-ink-muted sm:text-right sm:text-sm">
          {{ cafe.visit.note }}
        </p>
      </div>

      <!-- Structured 2-Panel Hospitality Directory Card -->
      <div class="visit-card mt-7 grid grid-cols-1 border-2 border-ink bg-white md:mt-10 md:grid-cols-12">
        <!-- Hours Panel -->
        <div class="border-b border-ink/20 bg-paper-tint/70 p-5 sm:p-8 md:col-span-5 md:border-r md:border-b-0">
          <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-dark">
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
              <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-dark">
                Location
              </h3>
              <address class="mt-3 not-italic text-[15px] font-medium leading-relaxed text-ink">
                <div v-for="line in cafe.visit.addressLines" :key="line">
                  {{ line }}
                </div>
              </address>
            </div>

            <a
              :href="cafe.visit.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group mt-5 inline-flex min-h-11 w-full items-center justify-between border border-ink bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-[background-color,border-color,transform] duration-200 hover:border-copper-dark hover:bg-copper-dark active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark sm:w-auto sm:justify-center sm:gap-2"
            >
              <span>Open in Maps</span>
              <span class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <div class="p-5 sm:p-8">
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-dark">
              Contact
            </h3>
            <ul class="mt-2 space-y-0.5 text-[15px] font-medium text-ink">
              <li>
                <a
                  :href="`tel:${cafe.visit.phone.replace(/[^\d+]/g, '')}`"
                  class="inline-flex min-h-11 items-center underline decoration-ink/35 underline-offset-4 transition-colors hover:text-copper-dark hover:decoration-copper-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark"
                >
                  {{ cafe.visit.phone }}
                </a>
              </li>
              <li>
                <a
                  :href="`mailto:${cafe.visit.email}`"
                  class="inline-flex min-h-11 items-center break-all underline decoration-ink/35 underline-offset-4 transition-colors hover:text-copper-dark hover:decoration-copper-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark"
                >
                  {{ cafe.visit.email }}
                </a>
              </li>
              <li class="pt-1.5 text-xs font-medium tracking-[0.04em] text-ink-muted">
                Instagram &middot; {{ cafe.visit.instagram }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
