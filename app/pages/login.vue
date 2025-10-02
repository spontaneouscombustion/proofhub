<script setup lang="ts">
const { session } = useSession()

function goToDestination() {
  return navigateTo('/')
}

definePageMeta({
  middleware: ['guest'],
})

useHead({
  title: 'Login',
})

watch(
  session,
  (nv) => {
    if (nv) {
      return navigateTo('/')
    }
  },
)
</script>

<template>
  <UPage>
    <UPageHeader title="Login to your account" />
    <UPageBody>
      <AppLoginForm @on-session-create="goToDestination()" />
    </UPageBody>
  </UPage>
</template>
