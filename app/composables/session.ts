export const useSession = () => {
  const { account, init, clear } = useAccount()
  const session = useState('session.current')

  function getCurrent(): void {
    return account.getSession({
      sessionId: 'current',
    }).then((response) => {
      session.value = response
      init()
    }).catch(err => console.log(err))
  }

  function createByEmailPassword(email: string, password: string) {
    return account.createEmailPasswordSession({
      email: email,
      password: password,
    }).then((response) => {
      session.value = response
      init()
    })
  }

  function destroy() {
    return account.deleteSession({
      sessionId: 'current',
    }).then(() => {
      session.value = undefined
      clear()
    })
  }

  callOnce(() => getCurrent())

  return { session, createByEmailPassword, destroy }
}
