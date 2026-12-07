<script setup>
import { ref } from 'vue'
import { profile } from '../data/content.js'

const links = [
  { id: 'experience', label: 'Expériences' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'projects', label: 'Projets' },
  { id: 'skills', label: 'Compétences' },
  { id: 'about', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
]
const open = ref(false)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 sm:px-10">
      <a href="#top" class="display text-xl">{{ profile.name }}</a>
      <nav class="hidden items-center gap-7 text-sm md:flex" aria-label="Sections">
        <a v-for="l in links" :key="l.id" :href="`#${l.id}`" class="text-ink/75 transition-colors hover:text-accent">{{ l.label }}</a>
      </nav>
      <button type="button" class="text-sm font-medium md:hidden" :aria-expanded="open" @click="open = !open">
        {{ open ? 'Fermer' : 'Menu' }}
      </button>
    </div>
    <nav v-if="open" class="border-t border-line px-6 py-2 md:hidden" aria-label="Sections">
      <a v-for="l in links" :key="l.id" :href="`#${l.id}`" class="block py-2" @click="open = false">{{ l.label }}</a>
    </nav>
  </header>
</template>
