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
      // Section lead reveal
      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: '.about-lead',
          start: 'top 88%',
          once: true,
        },
      })
        .from('.about-eyebrow-rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.35,
        })
        .from('.about-lead-item', {
          opacity: 0,
          y: 18,
          duration: 0.56,
          stagger: 0.08,
        }, '<0.04')

      // Photo clip reveal + spec rail stagger
      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: '.about-media-grid',
          start: 'top 95%',
          once: true,
        },
      })
        .from('.about-photo-frame', {
          clipPath: 'inset(8% 0% 0% 0%)',
          opacity: 0,
          duration: 0.42,
        })
        .from('.about-spec-item', {
          opacity: 0,
          y: 10,
          duration: 0.28,
          stagger: 0.03,
        }, '<0.03')

      // Subtle continuous scroll settle on interior photography
      gsap.fromTo(
        '.about-photo-img',
        { scale: 1.07, yPercent: -2.5 },
        {
          scale: 1.02,
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      // Editorial copy reveal
      gsap.from('.about-copy-para', {
        opacity: 0,
        y: 10,
        duration: 0.32,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-copy-wrap',
          start: 'top 96%',
          once: true,
        },
      })
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section id="about" ref="sectionRef" aria-labelledby="about-heading" class="bg-paper text-ink">
    <div class="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:py-24">
      <!-- Editorial Section Lead across full measure -->
      <div class="about-lead grid grid-cols-1 gap-4 border-b border-rule-light pb-6 sm:pb-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <p class="about-lead-item inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper-dark">
            <span class="about-eyebrow-rule h-px w-4 bg-copper-dark sm:w-5" aria-hidden="true" />
            <span>{{ cafe.about.eyebrow }}</span>
          </p>

          <h2
            id="about-heading"
            class="about-lead-item mt-3 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.65rem]"
          >
            {{ cafe.about.heading }}
          </h2>
        </div>
      </div>

      <!-- Asymmetric Editorial Composition: Offset Portrait + Vertical Spec Rail + Body -->
      <div class="mt-7 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        <!-- Offset Portrait + Side Spec Rail grouped tightly on mobile & desktop -->
        <div class="about-media-grid grid grid-cols-12 items-end gap-4 lg:col-span-7 lg:gap-6">
          <div class="col-span-7 sm:col-span-7">
            <div class="about-photo-frame border border-ink/20 bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(20,16,14,0.45)] sm:p-2">
              <div class="overflow-hidden bg-paper-tint">
                <img
                  :src="cafe.about.image"
                  :alt="cafe.about.imageAlt"
                  width="864"
                  height="1152"
                  loading="lazy"
                  decoding="async"
                  class="about-photo-img photo-grade aspect-[3/4] w-full object-cover object-center will-change-transform"
                >
              </div>
            </div>
          </div>

          <dl class="col-span-5 flex flex-col divide-y divide-rule-light border-y-2 border-ink sm:col-span-5">
            <div
              v-for="highlight in cafe.about.highlights"
              :key="highlight.label"
              class="about-spec-item py-3 sm:py-4"
            >
              <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-copper-dark">
                {{ highlight.label }}
              </dt>
              <dd class="mt-1 text-[13px] font-semibold leading-snug text-ink sm:text-sm">
                {{ highlight.value }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Editorial Story Copy offset with clean copper rule -->
        <div class="about-copy-wrap space-y-4 border-l-2 border-copper-dark pl-4 text-[15px] leading-[1.68] text-ink-muted sm:space-y-5 sm:pl-6 sm:text-base lg:col-span-5 lg:pt-2">
          <p v-for="paragraph in cafe.about.paragraphs" :key="paragraph" class="about-copy-para">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
