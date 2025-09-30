<script setup lang="ts">
useHead({
  titleTemplate: 'ProofHub | %s',
})
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />
    <AppNavMenu />
    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>
  </UApp>
</template>
