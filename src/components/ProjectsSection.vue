<script setup>
import { archProjects, otherProjects } from '../data/content.js'
import { assetUrl } from '../utils/asset.js'
import SectionHeading from './SectionHeading.vue'

const imageOf = (p) => p.image || (p.visual?.type === 'image' ? p.visual.src : null)
const projects = [...archProjects, ...otherProjects.filter((p) => !p.featured)].map(
  (p) => ({ ...p, img: imageOf(p), dark: p.visual?.dark }),
)
</script>

<template>
  <section id="projects" class="scroll-mt-24 py-20 sm:py-28">
    <SectionHeading title="Projets" />
    <ul class="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="p in projects" :key="p.name" v-reveal class="group flex flex-col">
        <div class="aspect-[4/3] overflow-hidden rounded-lg border border-line" :class="p.dark ? 'bg-ink' : 'bg-surface'">
          <img
            v-if="p.img"
            :src="assetUrl(p.img)"
            :alt="`Aperçu de ${p.name}`"
            loading="lazy"
            class="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
            :class="[p.dark ? 'object-contain' : 'object-cover object-top', p.name === 'Zelia' ? 'scale-[1.6] origin-[30%_40%] saturate-[0.55] brightness-95' : '']"
          />
        </div>
        <h3 class="display mt-5 text-3xl">{{ p.name }}</h3>
        <p class="mt-1 text-[13px] text-[#5f636b]">{{ p.meta }}</p>
        <p class="mt-3 text-[15px] leading-relaxed text-ink/85">{{ p.blurb }}</p>
        <p v-if="p.fact" class="mt-2 text-[15px] leading-relaxed text-ink">{{ p.fact }}</p>
        <p v-if="p.link || p.repo" class="mt-3 flex gap-5 text-sm text-accent">
          <a v-if="p.link" :href="p.link" target="_blank" rel="noopener" class="ulink">Voir le projet</a>
          <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener" class="ulink">Code sur GitHub</a>
        </p>
      </li>
    </ul>
  </section>
</template>
