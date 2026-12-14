<script setup lang="ts">
import { computed, ref } from 'vue'
import { cafe, type MenuCategory } from '~/data/cafe'

type FilterId = 'all' | MenuCategory['id']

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
</script>

<template>
  <section id="menu" class="border-y border-rule-dark bg-roast py-20 text-ivory sm:py-28">
    <div class="mx-auto max-w-5xl px-6 sm:px-8">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">
            <span class="h-px w-5 bg-copper" aria-hidden="true" />
            <span>{{ cafe.menu.eyebrow }}</span>
          </p>
          <h2
            class="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ivory sm:text-[2.65rem]"
          >
            {{ cafe.menu.heading }}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter menu by category"
          class="flex flex-wrap gap-2"
        >
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            role="tab"
            :aria-selected="activeFilter === filter.id"
            class="cursor-pointer border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
            :class="
              activeFilter === filter.id
                ? 'border-copper bg-copper text-roast'
                : 'border-ivory/20 bg-roast-elevated text-sand hover:border-ivory/50 hover:text-ivory'
            "
            @click="activeFilter = filter.id"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <div class="mt-14 space-y-16">
        <div v-for="category in visibleCategories" :key="category.id">
          <div class="flex flex-col gap-1.5 border-b-2 border-copper/70 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 class="font-display text-2xl font-medium tracking-[-0.015em] text-ivory sm:text-[1.75rem]">
              {{ category.label }}
            </h3>
            <p class="text-sm text-sand">
              {{ category.subtitle }}
            </p>
          </div>

          <ul class="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            <li
              v-for="item in category.items"
              :key="item.name"
              class="border-b border-rule-dark py-5"
            >
              <div class="flex items-baseline justify-between gap-4">
                <h4 class="text-[15px] font-semibold tracking-[-0.005em] text-ivory">
                  {{ item.name }}
                </h4>
                <span class="shrink-0 text-sm font-semibold tabular-nums text-copper">
                  {{ item.price }}
                </span>
              </div>
              <p class="mt-1.5 text-sm leading-relaxed text-sand">
                {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>

      <p class="mt-12 border-l-2 border-copper pl-4 text-xs font-medium tracking-[0.04em] text-sand">
        {{ cafe.menu.note }}
      </p>
    </div>
  </section>
</template>
