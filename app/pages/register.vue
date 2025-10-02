<script setup lang="ts">
const { session } = useSession()

function goToLogin() {
  return navigateTo('/login')
}

definePageMeta({
  middleware: ['guest'],
})

useHead({
  title: 'Registration',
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
    <UPageHeader title="Registration" />
    <UPageBody>
      <AppRegistrationForm @on-account-create="goToLogin()" />
    </UPageBody>
  </UPage>
</template>
