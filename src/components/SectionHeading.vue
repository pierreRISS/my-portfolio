<script setup>
defineProps({
  title: { type: String, required: true },
  dark: { type: Boolean, default: false },
})
</script>

<template>
  <header class="mb-12 border-t pt-5" :class="dark ? 'border-white/20' : 'border-line'">
    <h2 class="display text-[2.75rem] sm:text-[3.375rem]">{{ title }}</h2>
  </header>
</template>
