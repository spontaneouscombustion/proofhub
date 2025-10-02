<script setup lang="ts">
import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const emit = defineEmits<{
  onAccountCreate: [id: string]
}>()

const { start, finish } = useLoadingIndicator()
const toast = useToast()
const { create } = useAccount()

const schema = v.object({
  name: v.pipe(v.string(), v.minLength(4, 'Must be atleast 4 characters')),
  email: v.pipe(v.string(), v.email('Invalid email')),
  password: v.pipe(v.string(), v.minLength(8, 'Must be atleast 8 characters')),
})

type Schema = v.InferOutput<typeof schema>

const state = reactive({
  name: '',
  email: '',
  password: '',
})

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    start({ force: true })
    const response = await create(event.data.email, event.data.password, event.data.name)
    toast.add({ title: 'Success', description: 'Account has been created!', color: 'success' })
    emit('onAccountCreate', response.$id)
  }
  catch (err) {
    console.log(err)
    if (err instanceof Error) {
      toast.add({ title: 'Error', description: err.message, color: 'error' })
    }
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
      label="Name"
      name="name"
    >
      <UInput
        v-model="state.name"
        type="text"
      />
    </UFormField>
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
      Create My Account
    </UButton>
  </UForm>
</template>
