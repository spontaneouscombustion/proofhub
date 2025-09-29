<script setup lang="ts">
const { user } = useSession()

watch( user, (nv) => {
  console.log({ user: nv })
} )

</script>
<template>
  <UApp>
    <NuxtLoadingIndicator/>
    <AppNavMenu/>
    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>
  </UApp>
</template>
