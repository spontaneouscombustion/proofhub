export default defineNuxtRouteMiddleware(() => {
  const session = useSession()
  if( ! session.user.value ){
    return navigateTo('/login')
  }
})
