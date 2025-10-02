import { Account, ID } from 'appwrite'

export const useAccount = () => {
  const client = useAppwrite()
  const account = new Account(client)
  const user = useState('account.user')

  function create(email: string, password: string, name: string) {
    return account.create({
      userId: ID.unique(),
      email: email,
      password: password,
      name: name,
    })
  }

  function init() {
    return account.get()
      .then(response => user.value = response)
  }

  // function updateName(name: string) {
  // }

  // function updatePassword(newpass: string, oldpass: string | undefined) {
  // }

  function clear(): void {
    user.value = undefined
  }

  // callOnce(() => init())

  return {
    account, user, init, create, clear,
    // updateName, updatePassword,
  }
}
