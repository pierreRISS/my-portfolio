<script setup>
import { otherProjects } from '../data/content.js'
import { assetUrl } from '../utils/asset.js'
import SectionHeading from './SectionHeading.vue'

const hackathons = otherProjects.filter((p) => p.featured)
</script>

<template>
  <section id="hackathons" class="bleed scroll-mt-16 bg-night py-20 text-white sm:py-28">
    <SectionHeading title="Hackathons" dark />
    <ul class="grid gap-14 md:grid-cols-12 md:gap-10">
      <li
        v-for="(h, k) in hackathons"
        :key="h.name"
        v-reveal
        :class="'md:col-span-6'"
      >
        <div class="aspect-[4/3] overflow-hidden rounded-sm">
          <img :src="assetUrl(h.image)" :alt="`Photo : ${h.name}`" loading="lazy" class="h-full w-full object-cover" />
        </div>
        <div class="mt-5 flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 class="display text-3xl sm:text-4xl">{{ h.name.replace('Hackathon ', '') }}</h3>
          <p class="text-sm" :class="h.won ? 'font-semibold text-[#9fb0ff]' : 'text-white/60'">{{ h.meta }}</p>
        </div>
        <p class="mt-3 max-w-lg leading-relaxed text-white/80">{{ h.blurb }}</p>
      </li>
    </ul>
  </section>
</template>
