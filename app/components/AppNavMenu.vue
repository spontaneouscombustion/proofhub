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
      <UButton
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
      <template v-if="session.value">
        <div class="px-2.5 mt-2">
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
    </template>
  </UHeader>
</template>
