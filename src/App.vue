<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import HackathonSection from './components/HackathonSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AboutSection from './components/AboutSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main class="mx-auto max-w-7xl px-6 sm:px-10">
    <HeroSection />
    <ExperienceSection />
    <HackathonSection />
    <ProjectsSection />
    <div class="grid gap-x-16 lg:grid-cols-2">
      <SkillsSection />
      <AboutSection />
    </div>
  </main>
  <SiteFooter />
</template>
