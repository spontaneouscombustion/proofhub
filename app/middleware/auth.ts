export default defineNuxtRouteMiddleware(() => {
  const { session } = useSession()
  if (!session.value) {
    return navigateTo('/login')
  }
})
