<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cafe, type MenuCategory } from '~/data/cafe'

type FilterId = 'all' | MenuCategory['id']

const sectionRef = ref<HTMLElement | null>(null)
const listWrapRef = ref<HTMLElement | null>(null)
const activeFilter = ref<FilterId>('all')

const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  ...cafe.menu.categories.map((category) => ({
    id: category.id,
    label: category.label,
  })),
]

const visibleCategories = computed(() => {
  if (activeFilter.value === 'all') {
    return cafe.menu.categories
  }
  return cafe.menu.categories.filter((category) => category.id === activeFilter.value)
})

function selectFilter(id: FilterId) {
  if (activeFilter.value === id) return
  activeFilter.value = id

  nextTick(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (listWrapRef.value) {
      const rows = listWrapRef.value.querySelectorAll('.menu-row')
      gsap.killTweensOf(rows)
      gsap.set(rows, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
    }

    if (listWrapRef.value && !reduced) {
      gsap.killTweensOf(listWrapRef.value)
      gsap.fromTo(
        listWrapRef.value,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' },
      )
    }
    ScrollTrigger.refresh()
  })
}

let ctx: gsap.Context | null = null

onMounted(() => {
  if (!sectionRef.value) return
  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Section header reveal
      gsap.from('.menu-header-item', {
        opacity: 0,
        y: 14,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-header',
          start: 'top 98%',
          once: true,
        },
      })

      // Category headers reveal cleanly as each group arrives
      gsap.utils.toArray<HTMLElement>('.menu-category-head').forEach((head) => {
        gsap.from(head, {
          opacity: 0,
          y: 14,
          duration: 0.48,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: head,
            start: 'top 90%',
            once: true,
          },
        })
      })

      // Batched staggered entrance on menu rows as visitor scrolls
      gsap.set('.menu-row', { opacity: 0, y: 14 })
      ScrollTrigger.batch('.menu-row', {
        start: 'top 92%',
        once: true,
        interval: 0.08,
        batchMax: 6,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.44,
            stagger: 0.055,
            ease: 'power2.out',
            overwrite: true,
            clearProps: 'transform',
          })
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
  <section id="menu" ref="sectionRef" class="border-y border-rule-dark bg-roast py-14 text-ivory sm:py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <!-- Header & Segmented Category Filter Bar -->
      <div class="menu-header flex flex-col gap-5 border-b border-rule-dark pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
        <div>
          <p class="menu-header-item inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper sm:text-[11px]">
            <span class="h-px w-4 bg-copper sm:w-5" aria-hidden="true" />
            <span>{{ cafe.menu.eyebrow }}</span>
          </p>
          <h2
            class="menu-header-item mt-2.5 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ivory sm:text-[2.65rem]"
          >
            {{ cafe.menu.heading }}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter menu by category"
          class="menu-header-item grid grid-cols-2 gap-px bg-ivory/20 p-px sm:flex sm:flex-nowrap"
        >
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            role="tab"
            :aria-selected="activeFilter === filter.id"
            class="cursor-pointer px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] transition-[background-color,color,transform] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:px-4 sm:py-2.5 sm:text-[11px]"
            :class="
              activeFilter === filter.id
                ? 'bg-copper text-roast'
                : 'bg-roast-elevated text-sand hover:bg-roast-soft hover:text-ivory'
            "
            @click="selectFilter(filter.id)"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Ledger Categories: Left Category Column on Desktop, Crisp Dotted-Leader Rows -->
      <div ref="listWrapRef" class="mt-8 space-y-11 sm:mt-12 sm:space-y-14">
        <div
          v-for="(category, idx) in visibleCategories"
          :key="category.id"
          class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10"
        >
          <div class="menu-category-head border-b-2 border-copper/70 pb-3 lg:col-span-4 lg:border-b-0 lg:border-t-2 lg:pt-4">
            <div class="flex items-baseline justify-between gap-3">
              <h3 class="font-display text-[1.45rem] font-medium tracking-[-0.015em] text-ivory sm:text-[1.75rem]">
                {{ category.label }}
              </h3>
              <span class="text-[11px] font-semibold tabular-nums tracking-[0.18em] text-copper">
                0{{ idx + 1 }}
              </span>
            </div>
            <p class="mt-1 text-[13px] leading-snug text-sand sm:mt-2 sm:text-sm">
              {{ category.subtitle }}
            </p>
          </div>

          <ul class="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:col-span-8">
            <li
              v-for="item in category.items"
              :key="item.name"
              class="menu-row group border-b border-rule-dark py-3.5 transition-colors duration-200 hover:border-copper/45 sm:py-4"
            >
              <div class="flex items-baseline gap-2">
                <h4 class="shrink-0 text-[14.5px] font-semibold tracking-[-0.005em] text-ivory transition-colors duration-200 group-hover:text-copper sm:text-[15px]">
                  {{ item.name }}
                </h4>
                <span
                  class="mb-1 min-w-3 flex-1 border-b border-dotted border-ivory/25 transition-colors duration-200 group-hover:border-copper/45"
                  aria-hidden="true"
                />
                <span class="shrink-0 text-[14px] font-semibold tabular-nums text-copper">
                  {{ item.price }}
                </span>
              </div>
              <p class="mt-1 text-[13px] leading-[1.48] text-sand">
                {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>

      <p class="mt-10 border-l-2 border-copper pl-3.5 text-xs font-medium leading-relaxed tracking-[0.03em] text-sand sm:mt-12">
        {{ cafe.menu.note }}
      </p>
    </div>
  </section>
</template>
