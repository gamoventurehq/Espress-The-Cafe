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
  <section id="menu" class="border-y border-rule bg-linen/65 py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-6 sm:px-8">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-[11px] font-medium uppercase tracking-[0.22em] text-crema">
            {{ cafe.menu.eyebrow }}
          </p>
          <h2
            class="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-espresso sm:text-4xl"
          >
            {{ cafe.menu.heading }}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter menu by category"
          class="flex flex-wrap gap-x-6 gap-y-2 border-b border-rule sm:border-b-0"
        >
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            role="tab"
            :aria-selected="activeFilter === filter.id"
            class="cursor-pointer pb-2 text-sm transition-colors duration-200 sm:pb-1"
            :class="
              activeFilter === filter.id
                ? 'border-b border-espresso font-medium text-espresso'
                : 'border-b border-transparent text-stone hover:text-espresso'
            "
            @click="activeFilter = filter.id"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <div class="mt-14 space-y-16">
        <div v-for="category in visibleCategories" :key="category.id">
          <div class="flex flex-col gap-1 border-b border-espresso/20 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 class="font-serif text-2xl font-medium text-espresso">
              {{ category.label }}
            </h3>
            <p class="text-sm text-stone">
              {{ category.subtitle }}
            </p>
          </div>

          <ul class="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            <li
              v-for="item in category.items"
              :key="item.name"
              class="border-b border-rule py-5"
            >
              <div class="flex items-baseline justify-between gap-4">
                <h4 class="text-[15px] font-medium text-espresso">
                  {{ item.name }}
                </h4>
                <span class="shrink-0 text-sm tabular-nums text-espresso">
                  {{ item.price }}
                </span>
              </div>
              <p class="mt-1.5 text-sm leading-relaxed text-stone">
                {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>

      <p class="mt-12 text-xs tracking-wide text-stone">
        {{ cafe.menu.note }}
      </p>
    </div>
  </section>
</template>
