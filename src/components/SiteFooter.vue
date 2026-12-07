<script setup>
import { profile, availability } from '../data/content.js'
</script>

<template>
  <footer id="contact" class="scroll-mt-16 bg-night text-white">
    <div class="mx-auto max-w-7xl px-6 pt-20 pb-12 sm:px-10 sm:pt-28">
      <div class="border-t border-white/20 pt-5">
        <h2 class="display text-[2.75rem] sm:text-[3.375rem]">Contact</h2>
      </div>
      <p class="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
        Je cherche un stage de 5 mois, {{ availability.period.charAt(0).toLowerCase() + availability.period.slice(1) }}. Le plus simple, c’est de m’écrire.
      </p>
      <p class="mt-8">
        <a :href="`mailto:${profile.email}`" class="display break-all text-3xl underline decoration-white/30 decoration-1 underline-offset-8 transition-colors hover:text-[#9fb0ff] hover:decoration-current sm:text-6xl">{{ profile.email }}</a>
      </p>
      <p class="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-white/85">
        <a :href="`tel:${profile.phoneHref}`" class="ulink decoration-white/30">{{ profile.phone }}</a>
        <a :href="profile.github" target="_blank" rel="noopener" class="ulink decoration-white/30">GitHub</a>
        <a :href="profile.linkedin" target="_blank" rel="noopener" class="ulink decoration-white/30">LinkedIn</a>
      </p>
      <p class="mt-20 border-t border-white/15 pt-6 text-sm text-white/50">© {{ new Date().getFullYear() }} {{ profile.name }}, {{ profile.location.replaceAll(' · ', ', ') }}</p>
    </div>
  </footer>
</template>
