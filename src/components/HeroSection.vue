<script setup>
import { profile, availability, experiences } from '../data/content.js'
import { assetUrl } from '../utils/asset.js'

const apps = experiences.find((e) => e.apps)?.apps ?? []
const shots = ['ArtLea', 'GeoLea', 'Histolea']
  .map((n) => apps.find((a) => a.name === n))
  .filter(Boolean)
  .map((a) => ({ name: a.name, src: a.shots[0] }))
</script>

<template>
  <section id="top" class="pt-14 pb-20 sm:pt-20 sm:pb-28">
    <div class="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-7">
        <p class="text-sm tracking-wide text-muted">{{ profile.location.replaceAll(' · ', ', ') }}</p>
        <h1 class="display mt-4 text-[4.25rem] sm:text-[8.5rem]">Pierre Riss</h1>
        <p class="display mt-6 max-w-2xl text-2xl leading-snug font-normal sm:text-[2rem] sm:leading-[1.2]">
          Étudiant en 3ᵉ année à Epitech, en stage chez ET Edutainment, je m’occupe de sortir leurs apps sur l’App Store et Google Play.
        </p>
        <p class="mt-6 max-w-xl leading-relaxed text-ink/80">{{ profile.pitch }}</p>

        <p class="mt-9 max-w-xl leading-relaxed">
          <span class="font-semibold">{{ availability.label }}</span>, {{ availability.period.charAt(0).toLowerCase() + availability.period.slice(1) }}.
          <span class="text-ink/70">{{ availability.detail }}.</span>
        </p>

        <p class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a :href="`mailto:${profile.email}`" class="rounded-md bg-accent px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#2438a3]">{{ profile.email }}</a>
          <a :href="profile.github" target="_blank" rel="noopener" class="ulink">GitHub</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener" class="ulink">LinkedIn</a>
        </p>
      </div>

      <figure class="lg:col-span-5 lg:pt-10">
        <div class="flex items-start gap-3 sm:gap-4">
          <img
            v-for="(s, k) in shots"
            :key="s.name"
            :src="assetUrl(s.src)"
            :alt="`Capture de ${s.name}`"
            class="w-1/3 min-w-0 rounded-[1.1rem] shadow-xl shadow-ink/15 ring-1 ring-ink/10"
            :class="k === 1 ? 'mt-0' : 'mt-6'"
          />
        </div>
        <div class="mt-8 flex gap-6">
          <img v-for="a in apps" :key="a.name" :src="assetUrl(a.icon)" :alt="a.name" :title="a.name" class="h-9 w-9 rounded-lg" />
        </div>
        <figcaption class="mt-3 text-[13px] text-[#5f636b]">Trois des apps que j’ai publiées chez ET Edutainment. Visuels App Store réalisés par ET Edutainment, pas par moi.</figcaption>
      </figure>
    </div>
  </section>
</template>
