<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { cafe } from '~/data/cafe'

const mobileOpen = ref(false)
const headerRef = ref<HTMLElement | null>(null)
const menuBtnRef = ref<HTMLButtonElement | null>(null)

function closeMenu(restoreFocus = false) {
  mobileOpen.value = false
  if (restoreFocus) {
    menuBtnRef.value?.focus()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileOpen.value) {
    closeMenu(true)
  }
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function onNavEnter(el: Element, done: () => void) {
  const target = el as HTMLElement
  gsap.killTweensOf(target)
  if (prefersReducedMotion()) {
    gsap.set(target, { clearProps: 'all' })
    done()
    return
  }
  const fullHeight = target.scrollHeight
  gsap.fromTo(
    target,
    { height: 0, opacity: 0, overflow: 'hidden' },
    {
      height: fullHeight,
      opacity: 1,
      duration: 0.24,
      ease: 'power2.out',
      onComplete: () => {
        gsap.set(target, { clearProps: 'height,overflow' })
        done()
      },
    },
  )
}

function onNavLeave(el: Element, done: () => void) {
  const target = el as HTMLElement
  gsap.killTweensOf(target)
  if (prefersReducedMotion()) {
    done()
    return
  }
  gsap.to(target, {
    height: 0,
    opacity: 0,
    overflow: 'hidden',
    duration: 0.18,
    ease: 'power2.in',
    onComplete: done,
  })
}

let ctx: gsap.Context | null = null

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  if (!headerRef.value) return
  ctx = gsap.context(() => {}, headerRef.value)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  ctx?.revert()
})
</script>

<template>
  <header
    ref="headerRef"
    class="sticky top-0 z-40 border-t-2 border-t-copper border-b border-b-rule-dark bg-roast/95 backdrop-blur-md"
  >
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:h-16 sm:px-8">
      <a
        href="#top"
        class="group inline-flex min-h-11 min-w-0 items-center gap-2.5 text-ivory transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        @click="closeMenu(false)"
      >
        <span class="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.02em] text-ivory sm:text-[1.6rem]">
          {{ cafe.name }}
        </span>
        <span class="h-3.5 w-px shrink-0 bg-ivory/25" aria-hidden="true" />
        <span class="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
          {{ cafe.subtitle }}
        </span>
      </a>

      <nav aria-label="Primary" class="hidden items-center gap-4 sm:flex">
        <a
          v-for="item in cafe.nav"
          :key="item.href"
          :href="item.href"
          class="relative inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-xs font-medium uppercase tracking-[0.18em] text-sand transition-colors duration-200 after:absolute after:right-2.5 after:bottom-2.5 after:left-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-200 hover:text-ivory hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        >
          {{ item.label }}
        </a>
      </nav>

      <button
        ref="menuBtnRef"
        type="button"
        class="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center border border-ivory/25 bg-roast-elevated px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-[border-color,color,transform] duration-200 hover:border-copper hover:text-copper active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:hidden"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-navigation"
        @click="mobileOpen = !mobileOpen"
      >
        {{ mobileOpen ? 'Close' : 'Menu' }}
      </button>
    </div>

    <Transition :css="false" @enter="onNavEnter" @leave="onNavLeave">
      <nav
        v-if="mobileOpen"
        id="mobile-navigation"
        aria-label="Mobile"
        class="border-t border-rule-dark bg-roast-elevated px-5 py-2 sm:hidden"
      >
        <ul class="grid grid-cols-3 divide-x divide-rule-dark text-center">
          <li v-for="item in cafe.nav" :key="item.href">
            <a
              :href="item.href"
              class="flex min-h-11 items-center justify-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:text-copper active:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
              @click="closeMenu(false)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
