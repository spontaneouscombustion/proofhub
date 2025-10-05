<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { session, destroy } = useSession()

const items = computed<NavigationMenuItem[][]>(() => ([
  [
    {
      label: 'Home',
      icon: 'i-lucide-home',
      to: '/',
    },
  ],
  [
    ...(session.value
      ? [{
          label: 'Account',
          to: '/account',
        }]
      : [{
          label: 'Login',
          to: '/login',
        }, {
          label: 'Registration',
          to: '/register',
        }]),
  ],
]))

function handleLogout() {
  destroy().then(() => navigateTo('/login'))
}
</script>

<template>
  <UHeader title="ProofHub">
    <UNavigationMenu :items="items" />
    <template #right>
      <UColorModeButton />
      <UButton v-if="session"
        color="red"
        variant="solid"
        @click="handleLogout()"
      >
        Logout
      </UButton>
    </template>
    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
      <div class="px-2.5 mt-2" v-if="session">
        <UButton
          color="red"
          block
          variant="soft"
          @click="handleLogout()"
        >
          Logout
        </UButton>
      </div>
    </template>
  </UHeader>
</template>
