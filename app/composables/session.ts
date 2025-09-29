export const useSession = () => {
  const account = useAccount()
  const user = useState('session.user')
  async function getCurrentSession(){
    //watchEffect( async () => {
      try {
        const response = await account.get()
        user.value = response
      } catch(err) {
        console.log(err)
      }
    //} )
  }

  callOnce(() => getCurrentSession())

  return { user };
}
