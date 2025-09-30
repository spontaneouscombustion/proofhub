<script setup lang="ts">
import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const emit = defineEmits<{
  onSuccess: [id: string]
}>()

const { start, finish } = useLoadingIndicator()
const toast = useToast()
const { createByEmailPassword } = useSession()

const schema = v.object({
  email: v.pipe(v.string(), v.email('Invalid email')),
  password: v.pipe(v.string(), v.minLength(8, 'Must be atleast 8 characters')),
})

type Schema = v.InferOutput<typeof schema>

const state = reactive({
  email: '',
  password: '',
})

async function onSubmit(event: FormSubmitEvent<Schema>) {
  console.log(event.data)
  // const result = v.parse()
  try {
    start({ force: true })
    const response = await createByEmailPassword(event.data.email, event.data.password)
    emit('onSuccess', response.$id)
    toast.add({ title: 'Success', description: 'Welcome back!', color: 'success' })
  }
  catch (err) {
    console.log(err)
    toast.add({ title: 'Error', description: 'Invalid email and password combination.', color: 'error' })
  }
  finally {
    state.password = ''
    finish()
  }
}
</script>

<template>
  <UForm
    :schema="schema"
    :state="state"
    class="space-y-4"
    @submit="onSubmit"
  >
    <UFormField
      label="Email"
      name="email"
    >
      <UInput
        v-model="state.email"
        type="email"
      />
    </UFormField>
    <UFormField
      label="Password"
      name="password"
    >
      <UInput
        v-model="state.password"
        type="password"
      />
    </UFormField>
    <UButton type="submit">
      Sign In
    </UButton>
  </UForm>
</template>
