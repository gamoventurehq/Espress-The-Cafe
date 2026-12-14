<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { cafe } from '~/data/cafe'

const sectionRef = ref<HTMLElement | null>(null)
const headlineLines = computed(() => cafe.hero.headline.split(/(?<=\.)\s+/))

let ctx: gsap.Context | null = null
let cancelled = false

onMounted(() => {
  if (!sectionRef.value) return

  const startHeroTimeline = () => {
    if (cancelled || !sectionRef.value) return

    ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          delay: 0.12,
        })

        tl.addLabel('lead', 0)
          .from('.hero-rule', {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.36,
          }, 'lead')
          .from('.hero-eyebrow-text', {
            opacity: 0,
            x: -6,
            duration: 0.36,
          }, 'lead+=0.04')
          .from('.hero-line', {
            yPercent: 108,
            duration: 0.62,
            stagger: 0.09,
          }, 'lead+=0.06')
          .from('.hero-photo-frame', {
            clipPath: 'inset(7% 0% 0% 0%)',
            opacity: 0,
            duration: 0.64,
          }, 'lead+=0.18')
          .from('.hero-photo-img', {
            scale: 1.09,
            duration: 0.78,
            ease: 'power2.out',
          }, 'lead+=0.18')
          .from('.hero-desc', {
            opacity: 0,
            y: 12,
            duration: 0.44,
          }, 'lead+=0.34')
          .from('.hero-cta-wrap', {
            opacity: 0,
            y: 10,
            duration: 0.4,
          }, 'lead+=0.42')
          .from('.hero-meta-dock', {
            opacity: 0,
            y: 8,
            duration: 0.38,
          }, 'lead+=0.48')
      })
    }, sectionRef.value)
  }

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(startHeroTimeline)
  } else {
    startHeroTimeline()
  }
})

onUnmounted(() => {
  cancelled = true
  ctx?.revert()
})
</script>

<template>
  <section
    ref="sectionRef"
    class="flex min-h-[calc(100svh-3.25rem)] items-center border-b border-rule-dark bg-roast text-ivory sm:min-h-0 sm:block"
  >
    <div class="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:pt-12 sm:pb-16 lg:py-16">
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-12">
        <!-- Headline + Editorial Framing -->
        <div class="lg:col-span-6">
          <p class="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper sm:text-[11px]">
            <span class="hero-rule h-px w-4 bg-copper sm:w-5" aria-hidden="true" />
            <span class="hero-eyebrow-text">{{ cafe.hero.eyebrow }}</span>
          </p>

          <h1
            class="mt-2.5 font-display text-[2.15rem] font-medium leading-[1.02] tracking-[-0.025em] text-ivory sm:mt-4 sm:text-5xl lg:text-[4rem]"
          >
            <span
              v-for="line in headlineLines"
              :key="line"
              class="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
            >
              <span class="hero-line block will-change-transform">{{ line }}</span>
            </span>
          </h1>

          <!-- Mobile framed centerpiece positioned between headline and CTA/info dock -->
          <div class="hero-photo-frame mt-4 border border-ivory/15 bg-roast-elevated p-1.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] lg:hidden">
            <div class="relative overflow-hidden bg-roast-soft">
              <img
                :src="cafe.hero.image"
                :alt="cafe.hero.imageAlt"
                class="hero-photo-img photo-grade aspect-[16/9] w-full object-cover object-center will-change-transform"
                fetchpriority="high"
              >
              <div
                class="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10"
                aria-hidden="true"
              />
            </div>
          </div>

          <p class="hero-desc mt-3.5 max-w-lg text-[13.5px] leading-[1.55] text-sand sm:mt-5 sm:text-base sm:leading-[1.65]">
            {{ cafe.hero.description }}
          </p>

          <div class="hero-cta-wrap mt-4 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-5">
            <a
              :href="cafe.hero.ctaHref"
              class="group inline-flex w-full items-center justify-between bg-copper px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-roast transition-[background-color,transform] duration-200 hover:bg-ivory active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper sm:w-auto sm:justify-center sm:gap-3"
            >
              <span>{{ cafe.hero.ctaLabel }}</span>
              <span class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
            </a>

            <span class="hidden text-xs font-medium tracking-[0.04em] text-sand sm:inline">
              Open at 7 AM &middot; {{ cafe.visit.addressLines[0] }}
            </span>
          </div>

          <!-- Compact Hours & Location Dock above the fold -->
          <dl class="hero-meta-dock mt-4 grid grid-cols-2 divide-x divide-rule-dark border-y border-rule-dark py-2.5 sm:mt-8 sm:py-3.5">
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
          <div class="hero-photo-frame border border-ivory/15 bg-roast-elevated p-2 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]">
            <div class="relative overflow-hidden bg-roast-soft">
              <img
                :src="cafe.hero.image"
                :alt="cafe.hero.imageAlt"
                class="hero-photo-img photo-grade aspect-[4/3] w-full object-cover object-center will-change-transform"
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
