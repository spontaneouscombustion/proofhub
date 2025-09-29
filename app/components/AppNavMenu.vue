<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'Home',
      icon: 'i-lucide-home',
      to: '/',
    },
  ],
  [
    {
      label: 'Account',
      to: '/account',
    },
    {
      label: 'Login',
      to: '/login',
    },
    {
      label: 'Registration',
      to: '/register',
    },
  ],
])
</script>

<template>
  <UHeader title="App Name">
    <UNavigationMenu :items="items" />
    <template #right>
      <UColorModeButton />
    </template>
    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
