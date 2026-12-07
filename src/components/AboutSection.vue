<script setup>
import { education, languages, involvement, interests } from '../data/content.js'
import SectionHeading from './SectionHeading.vue'
</script>

<template>
  <section id="about" class="scroll-mt-24 pb-20 sm:pb-28">
    <SectionHeading title="Parcours" />
    <ul class="divide-y divide-line border-b border-line leading-relaxed text-ink/80 [&>li]:py-3.5 [&>li:first-child]:pt-0">
      <li v-for="e in education" :key="e.school"><span class="font-medium text-ink">{{ e.school }}</span><span v-if="e.period">, {{ e.period }}</span>. {{ e.detail }}.</li>
      <li v-for="l in languages" :key="l.name"><span class="font-medium text-ink">{{ l.name }}</span>, {{ l.level.replace(' · ', ', ') }}.</li>
      <li v-for="v in involvement" :key="v.name"><span class="font-medium text-ink">{{ v.name }}</span>. {{ v.detail }}</li>
      <li>J’aime aussi {{ interests.slice(1).join(', ').toLowerCase().replace(/, ([^,]*)$/, ' et $1') }}.</li>
    </ul>
  </section>
</template>
