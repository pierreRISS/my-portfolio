<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { assetUrl } from '../utils/asset.js'

// Visionneuse plein écran : Échap pour fermer, flèches pour naviguer
const props = defineProps({
  title: { type: String, required: true },
  images: { type: Array, required: true },
  start: { type: Number, default: 0 },
  link: { type: String, default: '' }, // fiche App Store
})
const emit = defineEmits(['close'])

const i = ref(props.start)
const current = computed(() => props.images[i.value])
const go = (d) => (i.value = (i.value + d + props.images.length) % props.images.length)

const onKey = (e) => {
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.documentElement.style.overflow = 'hidden'
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 flex flex-col bg-black/95 text-white backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="`Captures de ${title}`"
      @click.self="emit('close')"
    >
      <div class="flex items-center justify-between px-6 py-5 sm:px-10">
        <p class="text-lg font-semibold">
          {{ title }}
          <span class="ml-3 text-sm font-normal text-white/60">{{ i + 1 }} / {{ images.length }}</span>
        </p>
        <div class="flex items-center gap-3">
        <a
          v-if="link"
          :href="link"
          target="_blank"
          rel="noopener"
          class="text-sm underline underline-offset-4 hover:text-white/70"
          >Fiche App Store</a
        >
        <button type="button" class="rounded border border-white/40 px-3 py-1.5 text-sm hover:border-white" @click="emit('close')">
          Fermer
        </button>
        </div>
      </div>

      <div class="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4" @click.self="emit('close')">
        <img
          :key="current"
          :src="assetUrl(current)"
          :alt="`Capture ${i + 1} de ${title}`"
          class="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <template v-if="images.length > 1">
          <button
            type="button"
            aria-label="Capture précédente"
            class="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl hover:bg-white/25 sm:left-8"
            @click="go(-1)"
          >←</button>
          <button
            type="button"
            aria-label="Capture suivante"
            class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl hover:bg-white/25 sm:right-8"
            @click="go(1)"
          >→</button>
        </template>
      </div>

      <div class="flex justify-center gap-2 pb-6">
        <button
          v-for="(src, k) in images"
          :key="src"
          type="button"
          :aria-label="`Capture ${k + 1}`"
          class="h-1.5 rounded-full transition-all"
          :class="k === i ? 'w-8 bg-white' : 'w-4 bg-white/30 hover:bg-white/60'"
          @click="i = k"
        />
      </div>
    </div>
  </Teleport>
</template>
