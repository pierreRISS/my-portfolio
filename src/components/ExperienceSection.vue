<script setup>
import { experiences } from '../data/content.js'
import SectionHeading from './SectionHeading.vue'
import { assetUrl } from '../utils/asset.js'
import FlowDiagram from './FlowDiagram.vue'
import AppGallery from './AppGallery.vue'
import { ref } from 'vue'

// App sélectionnée dans la liste (aperçu) + visionneuse plein écran
const selected = ref(experiences.find((e) => e.apps)?.apps.find((a) => a.shots) ?? null)
const gallery = ref(null)
const openGallery = (app, start = 0) => (gallery.value = { title: app.name, images: app.shots, start, link: app.link })
</script>

<template>
  <section id="experience" class="scroll-mt-24 pb-10">
    <SectionHeading title="Expériences" />

    <ol class="divide-y divide-line [&>li]:py-14 [&>li:first-child]:pt-0 sm:[&>li]:py-20">
      <li v-for="e in experiences" :key="e.company" v-reveal>
        <div class="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div class="lg:col-span-4">
            <p class="text-sm tabular-nums text-muted">{{ e.period }}</p>
            <h3 class="display mt-2 text-4xl sm:text-5xl">
              <a v-if="e.link" :href="e.link" target="_blank" rel="noopener" class="transition-colors hover:text-accent">{{ e.company }}</a>
              <span v-else>{{ e.company }}</span>
            </h3>
            <p class="mt-3 text-[15px] leading-snug text-[#5f636b]">{{ e.role }}</p>
          </div>

          <div class="lg:col-span-8">
            <div class="space-y-4 text-[1.0625rem] leading-[1.7] text-ink/85">
              <p v-for="(para, k) in e.body" :key="k" :class="k === 0 ? 'text-ink' : ''">{{ para }}</p>
            </div>
            <details v-if="e.more" class="group mt-5">
              <summary class="cursor-pointer text-sm font-medium text-accent hover:underline">Plus de détails</summary>
              <ul class="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/80">
                <li v-for="p in e.more" :key="p">{{ p }}</li>
              </ul>
            </details>
          </div>
        </div>

        <div v-if="e.diagrams?.length" class="mt-10 space-y-6">
          <FlowDiagram v-for="d in e.diagrams" :key="d.title" v-bind="d" />
        </div>

        <div v-if="e.apps" class="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div v-if="selected" class="lg:col-span-7">
            <div class="flex h-56 items-end gap-3 sm:h-[28rem] sm:gap-5">
              <button
                v-for="(src, si) in selected.shots"
                :key="src"
                type="button"
                class="h-full min-w-0 flex-1 cursor-zoom-in"
                :aria-label="`Agrandir la capture ${si + 1} de ${selected.name}`"
                @click="openGallery(selected, si)"
              >
                <img
                  :src="assetUrl(src)"
                  :alt="`Capture ${si + 1} de ${selected.name}`"
                  loading="lazy"
                  class="h-full w-full rounded-2xl object-contain object-bottom drop-shadow-xl transition-transform duration-300 hover:-translate-y-1"
                />
              </button>
            </div>
            <p class="label mt-3">
              {{ selected.name }}. Clique sur une capture pour l’agrandir.
              <a v-if="selected.link" :href="selected.link" target="_blank" rel="noopener" class="ulink ml-1 text-ink">Fiche App Store</a>
            </p>
            <p class="mt-1 text-[13px] text-[#5f636b]">Visuels tirés des fiches App Store, réalisés par ET Edutainment. Je n’en suis pas l’auteur.</p>
          </div>
          <div class="lg:col-span-5">
            <p class="mb-3 text-[15px] text-[#5f636b]">Les {{ e.apps.length }} apps publiées</p>
            <ul class="divide-y divide-line border-y border-line">
              <li v-for="a in e.apps" :key="a.name">
                <button
                  v-if="a.shots"
                  type="button"
                  class="flex w-full items-center gap-4 px-2 py-2.5 text-left transition-colors"
                  :class="selected?.name === a.name ? 'bg-accent-soft text-accent' : 'hover:bg-surface'"
                  :aria-pressed="selected?.name === a.name"
                  @click="selected = a"
                >
                  <img :src="assetUrl(a.icon)" :alt="`Icône ${a.name}`" loading="lazy" class="h-10 w-10 rounded-lg" />
                  <span class="font-medium">{{ a.name }}</span>
                </button>
                <div v-else class="flex items-center gap-4 px-2 py-2.5">
                  <img :src="assetUrl(a.icon)" :alt="`Icône ${a.name}`" loading="lazy" class="h-10 w-10 rounded-lg" />
                  <span class="font-medium">{{ a.name }}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <figure v-if="e.visual" class="mt-10">
          <div class="overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-ink/10">
            <img :src="assetUrl(e.visual)" :alt="e.visualCaption || `Capture de ${e.company}`" loading="lazy" class="w-full" />
          </div>
          <figcaption v-if="e.visualCaption" class="label mt-2">{{ e.visualCaption }}</figcaption>
        </figure>

        <div v-if="e.gallery" class="mt-6 grid gap-4" :class="e.gallery.length > 1 ? 'sm:grid-cols-2' : ''">
          <figure v-for="g in e.gallery" :key="g.src">
            <div class="aspect-[16/10] overflow-hidden rounded-sm bg-surface ring-1 ring-ink/10">
              <img :src="assetUrl(g.src)" :alt="g.caption" loading="lazy" class="h-full w-full object-contain" />
            </div>
            <figcaption class="label mt-2">{{ g.caption }}</figcaption>
          </figure>
        </div>

        <p v-if="e.tags" class="mt-8 text-[13px] text-[#5f636b]">{{ e.tags.join(', ') }}</p>
      </li>
    </ol>
    <AppGallery
      v-if="gallery"
      :title="gallery.title"
      :images="gallery.images"
      :start="gallery.start"
      :link="gallery.link"
      @close="gallery = null"
    />
  </section>
</template>
