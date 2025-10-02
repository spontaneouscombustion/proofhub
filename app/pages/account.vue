<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
})

useHead({
  title: 'Account',
})
</script>

<template>
  <div>Account page</div>
</template>
