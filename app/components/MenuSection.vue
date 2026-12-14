<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cafe, type MenuCategory, type MenuItem } from '~/data/cafe'

type FilterId = 'all' | MenuCategory['id']

interface FlatMenuItem extends MenuItem {
  categoryId: MenuCategory['id']
  categoryLabel: string
}

const sectionRef = ref<HTMLElement | null>(null)
const tablistRef = ref<HTMLElement | null>(null)
const indicatorRef = ref<HTMLElement | null>(null)
const listWrapRef = ref<HTMLElement | null>(null)
const specCardBodyRef = ref<HTMLElement | null>(null)
const tabRefs = ref<HTMLButtonElement[]>([])

const activeFilter = ref<FilterId>('all')

const allItems: FlatMenuItem[] = cafe.menu.categories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryLabel: category.label,
  })),
)

const selectedItemId = ref<string>(allItems[0]!.id)
const expandedMobileId = ref<string | null>(null)

const selectedItem = computed(
  () => allItems.find((item) => item.id === selectedItemId.value) ?? allItems[0]!,
)

const filters: { id: FilterId; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: allItems.length },
  ...cafe.menu.categories.map((category) => ({
    id: category.id,
    label: category.label,
    count: category.items.length,
  })),
]

function isReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function positionIndicator(animate = true) {
  const idx = filters.findIndex((f) => f.id === activeFilter.value)
  const btn = tabRefs.value[idx]
  const indicator = indicatorRef.value
  if (!btn || !indicator) return

  const vars = {
    x: btn.offsetLeft,
    y: btn.offsetTop,
    width: btn.offsetWidth,
    height: btn.offsetHeight,
  }

  if (!animate || isReducedMotion()) {
    gsap.set(indicator, vars)
  } else {
    gsap.to(indicator, {
      ...vars,
      duration: 0.3,
      ease: 'power3.out',
      overwrite: true,
    })
  }
}

function selectItem(item: FlatMenuItem, toggleMobile = false) {
  if (toggleMobile) {
    expandedMobileId.value = expandedMobileId.value === item.id ? null : item.id
    nextTick(() => ScrollTrigger.refresh())
  }
  if (selectedItemId.value === item.id) return
  selectedItemId.value = item.id

  if (specCardBodyRef.value && !isReducedMotion()) {
    gsap.killTweensOf(specCardBodyRef.value)
    gsap.fromTo(
      specCardBodyRef.value,
      { opacity: 0.45, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' },
    )
  }
}

function selectFilter(id: FilterId) {
  if (activeFilter.value === id) return

  // Hand card ownership exclusively to GSAP Flip once the visitor filters categories
  if (batchTriggers.length) {
    batchTriggers.forEach((t) => t.kill())
    batchTriggers = []
  }

  const reduced = isReducedMotion()
  const cards = listWrapRef.value
    ? Array.from(listWrapRef.value.querySelectorAll<HTMLElement>('.menu-flip-card'))
    : []

  if (cards.length) {
    gsap.killTweensOf(cards)
    gsap.set(cards, { clearProps: 'opacity,transform' })
  }

  const state = !reduced && cards.length ? Flip.getState(cards) : null

  activeFilter.value = id

  // Keep desktop preview synced to a visible item in the active category
  if (id !== 'all') {
    const firstMatch = allItems.find((item) => item.categoryId === id)
    if (firstMatch && selectedItem.value.categoryId !== id) {
      selectedItemId.value = firstMatch.id
    }
  }

  nextTick(() => {
    positionIndicator(true)

    if (state && !reduced) {
      Flip.from(state, {
        targets: cards,
        duration: 0.44,
        ease: 'power3.inOut',
        absoluteOnLeave: true,
        nested: true,
        stagger: 0.016,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.96, y: 10 },
            { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity' },
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            scale: 0.96,
            duration: 0.18,
            ease: 'power2.in',
          }),
        onComplete: () => {
          const visible = cards.filter((el) => getComputedStyle(el).display !== 'none')
          gsap.set(visible, { opacity: 1, clearProps: 'opacity,transform' })
          ScrollTrigger.refresh()
        },
      })
    } else {
      gsap.set(cards, { clearProps: 'opacity,transform' })
      ScrollTrigger.refresh()
    }
  })
}

function handleTabKeydown(event: KeyboardEvent, index: number) {
  let nextIndex: number | null = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (index + 1) % filters.length
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (index - 1 + filters.length) % filters.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = filters.length - 1
  }

  if (nextIndex !== null) {
    event.preventDefault()
    const target = filters[nextIndex]
    if (target) {
      selectFilter(target.id)
      tabRefs.value[nextIndex]?.focus()
    }
  }
}

let ctx: gsap.Context | null = null
let batchTriggers: ScrollTrigger[] = []
let resizeHandler: (() => void) | null = null

onMounted(() => {
  if (!sectionRef.value) return
  gsap.registerPlugin(ScrollTrigger, Flip)

  nextTick(() => positionIndicator(false))
  resizeHandler = () => positionIndicator(false)
  window.addEventListener('resize', resizeHandler, { passive: true })

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Safe scroll-reveal: never hide elements already inside or above the viewport (e.g., direct #menu hash jumps)
      const headerEl = sectionRef.value?.querySelector<HTMLElement>('.menu-header')
      if (headerEl && headerEl.getBoundingClientRect().top > window.innerHeight * 0.95) {
        gsap.from('.menu-header-item', {
          opacity: 0,
          y: 16,
          duration: 0.46,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headerEl,
            start: 'top 95%',
            once: true,
          },
        })
      }

      const offscreenCards = gsap.utils
        .toArray<HTMLElement>('.menu-flip-card')
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.98)

      if (offscreenCards.length) {
        batchTriggers = ScrollTrigger.batch(offscreenCards, {
          start: 'top 94%',
          once: true,
          interval: 0.08,
          batchMax: 6,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { opacity: 0.15, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.42,
                stagger: 0.045,
                ease: 'power2.out',
                overwrite: true,
                clearProps: 'transform,opacity',
              },
            )
          },
        })
      }
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  batchTriggers.forEach((t) => t.kill())
  batchTriggers = []
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  ctx?.revert()
})
</script>

<template>
  <section id="menu" ref="sectionRef" aria-labelledby="menu-heading" class="border-y border-rule-dark bg-roast py-14 text-ivory sm:py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <!-- Header & Sliding Copper Indicator Category Tabs -->
      <div class="menu-header flex flex-col gap-5 border-b border-rule-dark pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-8">
        <div>
          <p class="menu-header-item inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
            <span class="h-px w-4 bg-copper sm:w-5" aria-hidden="true" />
            <span>{{ cafe.menu.eyebrow }}</span>
          </p>
          <h2
            id="menu-heading"
            class="menu-header-item mt-2.5 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-ivory sm:text-[2.65rem]"
          >
            {{ cafe.menu.heading }}
          </h2>
        </div>

        <div
          ref="tablistRef"
          role="tablist"
          aria-label="Filter menu by category"
          class="menu-header-item relative grid grid-cols-2 border border-ivory/20 bg-roast-elevated sm:inline-flex sm:flex-nowrap"
        >
          <!-- Animated Sliding Copper Pill -->
          <div
            ref="indicatorRef"
            aria-hidden="true"
            class="pointer-events-none absolute top-0 left-0 z-0 bg-copper"
          />

          <button
            v-for="(filter, idx) in filters"
            :id="`menu-tab-${filter.id}`"
            :key="filter.id"
            ref="tabRefs"
            type="button"
            role="tab"
            :aria-selected="activeFilter === filter.id"
            aria-controls="menu-panel"
            :tabindex="activeFilter === filter.id ? 0 : -1"
            class="relative z-10 flex min-h-11 cursor-pointer items-center justify-center gap-1.5 border-r border-b border-ivory/10 px-3.5 text-center text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 active:scale-[0.98] focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:border-b-0 sm:px-4"
            :class="
              activeFilter === filter.id
                ? 'text-roast'
                : 'text-sand hover:text-ivory'
            "
            @click="selectFilter(filter.id)"
            @keydown="handleTabKeydown($event, idx)"
          >
            <span>{{ filter.label }}</span>
            <span
              class="text-[11px] tabular-nums"
              :class="activeFilter === filter.id ? 'text-roast/75' : 'text-copper'"
            >
              {{ filter.count }}
            </span>
          </button>
        </div>
      </div>

      <!-- Interactive Split: Desktop Sticky Brew-Spec Card + GSAP Flip Menu Grid -->
      <div
        id="menu-panel"
        role="tabpanel"
        :aria-labelledby="`menu-tab-${activeFilter}`"
        class="mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10"
      >
        <!-- Desktop Sticky Brew-Spec Inspector -->
        <aside
          aria-label="Selected item brew specifications"
          class="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block"
        >
          <div class="border border-copper/45 bg-roast-elevated p-6">
            <div class="flex items-center justify-between border-b border-rule-dark pb-3">
              <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
                Brew Spec Sheet
              </span>
              <span class="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">
                {{ selectedItem.categoryLabel }}
              </span>
            </div>

            <div ref="specCardBodyRef" class="mt-5">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="font-display text-2xl font-medium tracking-[-0.015em] text-ivory">
                  {{ selectedItem.name }}
                </h3>
                <span class="text-base font-semibold tabular-nums text-copper">
                  {{ selectedItem.price }}
                </span>
              </div>

              <p class="mt-2.5 text-sm leading-relaxed text-sand">
                {{ selectedItem.description }}
              </p>

              <dl class="mt-6 divide-y divide-rule-dark border-t border-rule-dark text-sm">
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                    Dose
                  </dt>
                  <dd class="text-right font-medium text-ivory">
                    {{ selectedItem.spec.dose }}
                  </dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                    Yield
                  </dt>
                  <dd class="text-right font-medium tabular-nums text-ivory">
                    {{ selectedItem.spec.yield }}
                  </dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                    Origin
                  </dt>
                  <dd class="text-right font-medium text-ivory">
                    {{ selectedItem.spec.origin }}
                  </dd>
                </div>
                <div class="py-3">
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                    Cup Note
                  </dt>
                  <dd class="mt-1 font-medium text-ivory">
                    {{ selectedItem.spec.note }}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <p class="mt-4 border-l-2 border-copper pl-3.5 text-xs font-medium leading-relaxed text-sand">
            {{ cafe.menu.note }}
          </p>
        </aside>

        <!-- GSAP Flip Reflowing Menu Grid -->
        <div ref="listWrapRef" class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-8">
          <div
            v-for="item in allItems"
            v-show="activeFilter === 'all' || item.categoryId === activeFilter"
            :key="item.id"
            :data-flip-id="item.id"
            class="menu-flip-card"
          >
            <button
              type="button"
              :aria-expanded="expandedMobileId === item.id"
              class="group flex min-h-11 w-full cursor-pointer flex-col border px-4 py-3.5 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:px-5 sm:py-4"
              :class="
                selectedItemId === item.id
                  ? 'border-copper/65 bg-roast-elevated lg:-translate-y-0.5'
                  : 'border-rule-dark bg-roast hover:border-copper/45 hover:bg-roast-elevated lg:hover:-translate-y-0.5'
              "
              @mouseenter="selectItem(item, false)"
              @focus="selectItem(item, false)"
              @click="selectItem(item, true)"
            >
              <div class="flex w-full items-center justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {{ item.categoryLabel }}
                </span>
                <span class="text-[11px] font-semibold uppercase tracking-[0.14em] text-sand lg:hidden">
                  {{ expandedMobileId === item.id ? 'Hide Spec −' : 'Brew Spec +' }}
                </span>
              </div>

              <div class="mt-1.5 flex w-full items-baseline gap-2">
                <h3 class="shrink-0 text-[15px] font-semibold tracking-[-0.005em] text-ivory transition-colors duration-200 group-hover:text-copper">
                  {{ item.name }}
                </h3>
                <span
                  class="mb-1 min-w-3 flex-1 border-b border-dotted border-ivory/25 transition-colors duration-200 group-hover:border-copper/45"
                  aria-hidden="true"
                />
                <span class="shrink-0 text-[14px] font-semibold tabular-nums text-copper">
                  {{ item.price }}
                </span>
              </div>

              <p class="mt-1.5 text-[13.5px] leading-[1.5] text-sand">
                {{ item.description }}
              </p>

              <!-- Mobile Inline Expandable Brew-Spec Drawer -->
              <dl
                v-if="expandedMobileId === item.id"
                class="mt-3.5 grid w-full grid-cols-2 gap-x-4 gap-y-2 border-t border-copper/35 pt-3 text-xs lg:hidden"
              >
                <div>
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.12em] text-copper">
                    Dose
                  </dt>
                  <dd class="mt-0.5 font-medium text-ivory">
                    {{ item.spec.dose }}
                  </dd>
                </div>
                <div>
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.12em] text-copper">
                    Yield
                  </dt>
                  <dd class="mt-0.5 font-medium tabular-nums text-ivory">
                    {{ item.spec.yield }}
                  </dd>
                </div>
                <div class="col-span-2">
                  <dt class="text-[11px] font-semibold uppercase tracking-[0.12em] text-copper">
                    Origin &amp; Note
                  </dt>
                  <dd class="mt-0.5 font-medium text-ivory">
                    {{ item.spec.origin }} &middot; {{ item.spec.note }}
                  </dd>
                </div>
              </dl>
            </button>
          </div>
        </div>
      </div>

      <p class="mt-8 border-l-2 border-copper pl-3.5 text-xs font-medium leading-relaxed tracking-[0.03em] text-sand lg:hidden">
        {{ cafe.menu.note }}
      </p>
    </div>
  </section>
</template>
