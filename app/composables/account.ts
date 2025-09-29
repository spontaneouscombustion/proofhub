import { Account } from 'appwrite'

export const useAccount = () => {

  const client = useAppwrite()
  const account = new Account(client)

  return account
}
