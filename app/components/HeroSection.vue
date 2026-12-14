<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { cafe } from '~/data/cafe'

const sectionRef = ref<HTMLElement | null>(null)
const headlineRef = ref<HTMLElement | null>(null)

let ctx: gsap.Context | null = null
let splitInstance: SplitText | null = null
let cancelled = false

onMounted(() => {
  if (!sectionRef.value) return
  gsap.registerPlugin(ScrollTrigger, SplitText)

  const initMotion = () => {
    if (cancelled || !sectionRef.value) return

    ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Immediate visible first paint: never start from blank opacity: 0
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        })

        tl.fromTo(
          '.hero-rule',
          { scaleX: 0.2, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.55 },
          0,
        )
          .fromTo(
            '.hero-bg-img',
            { scale: 1.09 },
            { scale: 1.03, duration: 1.0, ease: 'power2.out' },
            0,
          )
          .fromTo(
            '.hero-support',
            { y: 12, opacity: 0.72 },
            { y: 0, opacity: 1, duration: 0.62, stagger: 0.07, clearProps: 'transform,opacity' },
            0.12,
          )

        if (headlineRef.value) {
          splitInstance = SplitText.create(headlineRef.value, {
            type: 'lines,words',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { yPercent: 52, opacity: 0.25 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.72,
                  stagger: 0.055,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              )
            },
          })
        }

        // Scrubbed scale + parallax handoff as visitor scrolls out of hero
        gsap.fromTo(
          '.hero-bg-parallax',
          { yPercent: 0, scale: 1 },
          {
            yPercent: 14,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.value,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        )

        gsap.to('.hero-foreground', {
          y: -32,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, sectionRef.value)
  }

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(initMotion)
  } else {
    initMotion()
  }
})

onUnmounted(() => {
  cancelled = true
  splitInstance?.revert()
  ctx?.revert()
})
</script>

<template>
  <section
    ref="sectionRef"
    aria-labelledby="hero-heading"
    class="relative flex min-h-[calc(100svh-3.5rem)] items-end overflow-hidden bg-roast text-ivory lg:min-h-[min(90svh,820px)]"
  >
    <!-- Full-bleed edge-to-edge editorial photograph -->
    <div class="hero-bg-parallax pointer-events-none absolute inset-0 overflow-hidden will-change-transform">
      <img
        :src="cafe.hero.image"
        :alt="cafe.hero.imageAlt"
        width="1344"
        height="756"
        decoding="async"
        fetchpriority="high"
        class="hero-bg-img photo-grade h-full w-full object-cover object-[56%_center] will-change-transform lg:object-center"
      >
    </div>

    <!-- Editorial directional obsidian scrim for crisp AAA contrast while letting sunlit cups glow -->
    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,16,14,0.84)_0%,rgba(20,16,14,0.32)_36%,rgba(20,16,14,0.72)_64%,rgba(20,16,14,0.96)_100%)] lg:bg-[linear-gradient(90deg,rgba(20,16,14,0.92)_0%,rgba(20,16,14,0.76)_44%,rgba(20,16,14,0.28)_78%,rgba(20,16,14,0.45)_100%)]"
      aria-hidden="true"
    />

    <!-- Custom WebGL warm espresso-grain & morning light drift overlay -->
    <AmbientBackdrop />

    <!-- Foreground Editorial Composition -->
    <div class="hero-foreground relative z-10 mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-6xl flex-col justify-between px-5 pt-7 pb-6 will-change-transform sm:px-8 sm:pt-12 sm:pb-10 lg:min-h-[min(90svh,820px)] lg:justify-end lg:py-16">
      <!-- Top Oversized Display Title -->
      <div class="max-w-xl lg:max-w-3xl">
        <p class="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">
          <span class="hero-rule h-px w-5 bg-copper" aria-hidden="true" />
          <span>{{ cafe.hero.eyebrow }}</span>
        </p>

        <h1
          id="hero-heading"
          ref="headlineRef"
          class="mt-3 font-display text-[2.65rem] font-medium leading-[1.04] tracking-[-0.03em] text-ivory sm:mt-4 sm:text-6xl lg:text-[5.15rem] lg:leading-[1.01]"
        >
          {{ cafe.hero.headline }}
        </h1>
      </div>

      <!-- Bottom Grounded Story, Primary CTA & Hours/Location Dock -->
      <div class="mt-auto pt-24 sm:pt-28 lg:mt-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-0">
        <div class="lg:col-span-6">
          <p class="hero-support max-w-md text-[14px] leading-[1.58] text-ivory/90 sm:text-base sm:leading-[1.65]">
            {{ cafe.hero.description }}
          </p>

          <div class="hero-support mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-5">
            <a
              :href="cafe.hero.ctaHref"
              class="group inline-flex min-h-11 w-full items-center justify-between bg-copper px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-roast transition-[background-color,transform] duration-200 hover:bg-ivory active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper sm:w-auto sm:justify-center sm:gap-3"
            >
              <span>{{ cafe.hero.ctaLabel }}</span>
              <span class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
            </a>

            <span class="hidden text-xs font-medium tracking-[0.04em] text-sand sm:inline">
              Open at 7 AM &middot; {{ cafe.visit.addressLines[0] }}
            </span>
          </div>
        </div>

        <dl class="hero-support mt-4 grid grid-cols-2 divide-x divide-ivory/20 border-y border-ivory/20 bg-roast/55 py-2.5 backdrop-blur-xs lg:col-span-6 lg:mt-0 lg:bg-roast/70 lg:px-5 lg:py-4">
          <div class="pr-3 sm:pr-5">
            <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-copper">
              {{ cafe.visit.hours[0].days }}
            </dt>
            <dd class="mt-0.5 text-[13px] font-medium tabular-nums text-ivory sm:text-sm">
              {{ cafe.visit.hours[0].time }}
            </dd>
          </div>
          <div class="pl-3 sm:pl-5">
            <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-copper">
              {{ cafe.visit.addressLines[1] }}
            </dt>
            <dd class="mt-0.5 text-[13px] font-medium text-ivory sm:text-sm">
              {{ cafe.visit.addressLines[0] }}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
