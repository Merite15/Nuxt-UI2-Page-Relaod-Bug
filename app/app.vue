<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: 'fr',
  },
  link: [
    {
      rel: 'icon',
      type: 'image/io',
      href: '/logo.jpg'
    }
  ]
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />

    </NuxtLayout>
  </div>
</template>

<style></style>