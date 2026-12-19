<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

const { resetPassword } = useAuth()
const toast = useToast()
const { errors, required, email, validateAll } = useFormValidation()

const userEmail = ref('')
const sent = ref(false)
const submitError = ref('')

const handleSubmit = async () => {
  submitError.value = ''
  if (!validateAll([{ field: 'email', value: userEmail.value, rules: [required('E-posta'), email] }])) {
    return
  }
  try {
    await resetPassword(userEmail.value)
    sent.value = true
    toast.success('Şifre sıfırlama bağlantısı gönderildi (simülasyon).')
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'İşlem başarısız oldu.'
  }
}
</script>

<template>
  <form class="auth-form" @submit.prevent="handleSubmit">
    <h1 class="auth-form__title">Şifre Sıfırlama</h1>
    <p class="auth-form__subtitle">
      Kayıtlı e-posta adresinizi girin, size sıfırlama bağlantısı gönderelim.
    </p>

    <FormField label="E-posta" for-id="reset-email" :error="errors.email" required>
      <BaseInput id="reset-email" v-model="userEmail" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(errors.email)" />
    </FormField>

    <p v-if="submitError" class="auth-form__error">{{ submitError }}</p>
    <p v-if="sent" class="auth-form__success">
      Sıfırlama bağlantısı e-posta adresinize gönderildi.
    </p>

    <BaseButton type="submit" variant="primary" size="lg" block>
      Bağlantı Gönder
    </BaseButton>

    <NuxtLink to="/giris" class="auth-form__back">← Giriş sayfasına dön</NuxtLink>
  </form>
</template>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.auth-form__title {
  margin: 0;
  font-size: var(--text-xl);
}

.auth-form__subtitle {
  margin: -0.5rem 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.auth-form__error {
  margin: 0;
  color: var(--color-danger);
  font-size: var(--text-xs);
}

.auth-form__success {
  margin: 0;
  color: var(--color-success-dark);
  font-size: var(--text-xs);
  font-weight: 600;
}

.auth-form__back {
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-primary-dark);
  font-weight: 600;
}
</style>
