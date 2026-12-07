<script setup>
// Schéma de flux, piloté par les données.
//   steps → étapes dans l'ordre ; chaque étape = un ou plusieurs nœuds empilés
//           (plusieurs nœuds = traitements en parallèle).
//   nœud  → { label, sub?, tone? } ; tone : 'accent' (mis en avant) | 'ink' (plein) | défaut
// Horizontal sur grand écran, vertical sur téléphone.
defineProps({
  title: { type: String, default: '' },
  steps: { type: Array, required: true },
  caption: { type: String, default: '' },
})

const toneClass = (tone) =>
  tone === 'accent'
    ? 'border-accent bg-accent text-bg'
    : tone === 'ink'
      ? 'border-ink bg-ink text-bg'
      : 'border-line-strong bg-white text-ink'
</script>

<template>
  <figure v-reveal class="rounded-sm bg-surface p-4 sm:p-7">
    <figcaption v-if="title" class="display mb-5 text-2xl">{{ title }}</figcaption>

    <ol class="flex flex-col items-stretch lg:flex-row lg:items-center">
      <template v-for="(step, si) in steps" :key="si">
        <li
          v-if="si > 0"
          aria-hidden="true"
          class="flex shrink-0 items-center justify-center py-1.5 text-muted lg:px-2 lg:py-0"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M3 12h17" />
            <path d="M14 6l6 6-6 6" />
          </svg>
        </li>
        <li
          class="min-w-0 flex-1 gap-2 lg:flex lg:flex-col"
          :class="step.length === 2 ? 'grid grid-cols-2' : 'flex flex-col'"
        >
          <div
            v-for="n in step"
            :key="n.label"
            class="rounded border px-3 py-2.5"
            :class="toneClass(n.tone)"
          >
            <p class="text-sm font-medium leading-snug">{{ n.label }}</p>
            <p
              v-if="n.sub"
              class="mt-0.5 text-[13px] leading-snug"
              :class="n.tone ? 'opacity-80' : 'text-muted'"
            >
              {{ n.sub }}
            </p>
          </div>
        </li>
      </template>
    </ol>

    <p v-if="caption" class="mt-5 text-sm leading-relaxed text-muted">{{ caption }}</p>
  </figure>
</template>
