<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cafe } from '~/data/cafe'

const sectionRef = ref<HTMLElement | null>(null)
const pinRef = ref<HTMLElement | null>(null)
const activeStep = ref(0)
const isReduced = ref(false)

let ctx: gsap.Context | null = null
let ritualTrigger: ScrollTrigger | null = null

function jumpToStep(index: number) {
  activeStep.value = index
  if (!ritualTrigger) return
  const targetProgress = index === 0 ? 0.02 : index === 1 ? 0.5 : 0.96
  const y = ritualTrigger.start + (ritualTrigger.end - ritualTrigger.start) * targetProgress
  const { $lenis } = useNuxtApp() as { $lenis?: { scrollTo: (pos: number, opts?: object) => void } }
  if ($lenis && !isReduced.value) {
    $lenis.scrollTo(y, { duration: 0.85 })
  } else {
    window.scrollTo({ top: y, behavior: isReduced.value ? 'auto' : 'smooth' })
  }
}

onMounted(() => {
  if (!sectionRef.value || !pinRef.value) return
  gsap.registerPlugin(ScrollTrigger)

  isReduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const totalSteps = cafe.about.ritual.length

      // Initial clipped states for step 2 & step 3 layers
      gsap.set('.ritual-photo-1', { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set('.ritual-photo-2', { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set('.ritual-photo-img-1', { scale: 1.1 })
      gsap.set('.ritual-photo-img-2', { scale: 1.1 })
      gsap.set('.ritual-progress-bar', { scaleX: 0, transformOrigin: 'left center' })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.value,
          start: 'top 56px',
          end: '+=190%',
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            ritualTrigger = self
            const idx = Math.min(totalSteps - 1, Math.floor(self.progress * totalSteps))
            if (activeStep.value !== idx) {
              activeStep.value = idx
            }
          },
        },
      })

      ritualTrigger = tl.scrollTrigger || null

      // Continuous progress bar fill across the full pinned timeline
      tl.to('.ritual-progress-bar', { scaleX: 1, ease: 'none', duration: 1 }, 0)

      // Subtle motion on base layer 0 during first third
      tl.to('.ritual-photo-img-0', { scale: 1.07, ease: 'none', duration: 0.42 }, 0)

      // Wipe in Milestone 02 (6:30 AM First Bake) between 24% and 52%
      tl.to('.ritual-photo-1', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.28 }, 0.24)
      tl.to('.ritual-photo-img-1', { scale: 1.0, ease: 'power2.out', duration: 0.34 }, 0.24)

      // Wipe in Milestone 03 (7:00 AM First Pour) between 60% and 88%
      tl.to('.ritual-photo-2', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.28 }, 0.6)
      tl.to('.ritual-photo-img-2', { scale: 1.0, ease: 'power2.out', duration: 0.34 }, 0.6)
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ritualTrigger = null
  ctx?.revert()
})
</script>

<template>
  <section id="about" ref="sectionRef" aria-labelledby="about-heading" class="bg-paper text-ink">
    <!-- Pinned Morning Ritual Stage -->
    <div
      ref="pinRef"
      class="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-6xl flex-col justify-center px-5 py-3.5 sm:px-8 sm:py-10 lg:min-h-[min(92svh,760px)]"
    >
      <!-- Top Editorial Lead + Progress Rail -->
      <div class="flex flex-col gap-2.5 border-b border-rule-light pb-3 lg:flex-row lg:items-end lg:justify-between lg:pb-6">
        <div>
          <p class="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper-dark">
            <span class="h-px w-4 bg-copper-dark sm:w-5" aria-hidden="true" />
            <span>{{ cafe.about.eyebrow }}</span>
          </p>
          <h2
            id="about-heading"
            class="mt-1 font-display text-[1.45rem] font-medium leading-[1.06] tracking-[-0.02em] text-ink sm:mt-1.5 sm:text-[2.4rem] lg:text-[2.75rem]"
          >
            {{ cafe.about.heading }}
          </h2>
        </div>

        <!-- Synchronized 3-Step Scrubbed Progress Tabs -->
        <div class="w-full lg:max-w-md">
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="(step, idx) in cafe.about.ritual"
              :key="step.id"
              type="button"
              class="flex min-h-11 cursor-pointer flex-col items-start justify-center border-b-2 pb-1 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-dark"
              :class="
                activeStep === idx
                  ? 'border-ink text-ink'
                  : 'border-rule-light text-ink-muted hover:text-ink'
              "
              @click="jumpToStep(idx)"
            >
              <span class="text-[11px] font-semibold tabular-nums tracking-[0.12em] text-copper-dark">
                {{ step.time }}
              </span>
              <span class="text-xs font-semibold tracking-[-0.01em]">
                {{ step.title }}
              </span>
            </button>
          </div>
          <div class="mt-1.5 h-0.5 w-full overflow-hidden bg-ink/10" aria-hidden="true">
            <div class="ritual-progress-bar h-full w-full bg-copper-dark" />
          </div>
        </div>
      </div>

      <!-- Synchronized Media + Narrative Grid -->
      <div class="mt-3.5 grid grid-cols-1 gap-3.5 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <!-- Clipped 3-Photo Editorial Stack -->
        <div class="lg:col-span-5">
          <div class="border border-ink/20 bg-white p-1.5 shadow-[0_20px_44px_-24px_rgba(20,16,14,0.4)] sm:p-2">
            <div class="relative aspect-[16/9] w-full overflow-hidden bg-paper-tint sm:aspect-[4/3] lg:aspect-[3/4]">
              <div
                v-for="(step, idx) in cafe.about.ritual"
                :key="step.id"
                class="absolute inset-0 overflow-hidden"
                :class="`ritual-photo-${idx}`"
                :style="isReduced ? { opacity: activeStep === idx ? 1 : 0 } : undefined"
              >
                <img
                  :src="step.image"
                  :alt="step.imageAlt"
                  :width="step.width"
                  :height="step.height"
                  :loading="idx === 0 ? 'eager' : 'lazy'"
                  decoding="async"
                  class="photo-grade h-full w-full object-cover object-center will-change-transform"
                  :class="`ritual-photo-img-${idx}`"
                >
              </div>

              <!-- Live Step Index & Time Stamp Badge -->
              <div class="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-2 bg-roast/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs">
                <span class="tabular-nums text-copper">{{ cafe.about.ritual[activeStep]?.index }}</span>
                <span aria-hidden="true">&middot;</span>
                <span class="tabular-nums">{{ cafe.about.ritual[activeStep]?.time }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Milestone Copy + Specs -->
        <div class="flex flex-col justify-between lg:col-span-7">
          <div class="min-h-[146px] sm:min-h-[190px]">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-dark">
              {{ cafe.about.ritual[activeStep]?.kicker }}
            </p>
            <div class="mt-1 flex items-baseline gap-2.5 sm:mt-2 sm:gap-3">
              <span class="font-display text-[1.75rem] font-medium tabular-nums tracking-[-0.03em] text-ink sm:text-5xl">
                {{ cafe.about.ritual[activeStep]?.time }}
              </span>
              <span class="font-display text-lg font-medium text-ink-muted sm:text-3xl">
                {{ cafe.about.ritual[activeStep]?.title }}
              </span>
            </div>

            <p class="mt-2 max-w-xl text-[13.5px] leading-[1.56] text-ink-muted sm:mt-4 sm:text-base sm:leading-[1.7]">
              {{ cafe.about.ritual[activeStep]?.summary }}
            </p>

            <p class="mt-2.5 inline-block border border-ink/20 bg-paper-tint px-3 py-1.5 text-xs font-semibold tabular-nums tracking-[0.05em] text-ink sm:mt-5">
              {{ cafe.about.ritual[activeStep]?.spec }}
            </p>
          </div>

          <!-- Compact 3-Highlight Bar Spec Rail on tablet/desktop -->
          <dl class="mt-6 hidden grid-cols-3 divide-x divide-rule-light border-t-2 border-ink pt-4 sm:grid lg:mt-8">
            <div
              v-for="highlight in cafe.about.highlights"
              :key="highlight.label"
              class="px-4 first:pl-0 last:pr-0"
            >
              <dt class="text-[11px] font-semibold uppercase tracking-[0.1em] text-copper-dark">
                {{ highlight.label }}
              </dt>
              <dd class="mt-0.5 text-sm font-semibold leading-snug text-ink">
                {{ highlight.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
