export const useSession = () => {
  const account = useAccount()
  const session = useState('session.user')

  function getCurrent(): void {
    return account.getSession({
      sessionId: 'current'
    }).then( response => session.value = response )
    .catch(err => console.log(err))
  }

  function createByEmailPassword( email: string, password: string ) {
    return account.createEmailPasswordSession({
      email: email,
      password: password
    }).then( response => session.value = response )
  }

  function destroy() {
    return account.deleteSession({
      sessionId: 'current'
    }).then( () => session.value = undefined )
  }

  callOnce(() => getCurrent())

  return { session, createByEmailPassword, destroy }
}
