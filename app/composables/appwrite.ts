import { Client } from 'appwrite'

export const useAppwrite = () => {
  const config = useRuntimeConfig()
  const client = new Client()
  const endpoint = config.public.appwriteEndpoint ?? "https://cloud.appwrite.io/v1"
  const project = config.public.appwriteProjectId
  client
    .setEndpoint( endpoint )
    .setProject( project )

  return client
}
