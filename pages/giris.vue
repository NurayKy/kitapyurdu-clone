<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useHead({ title: 'Giriş Yap — KitapYurdu Klon' })

const route = useRoute()
const { signIn, isLoading } = useAuth()
const { errors, required, email, minLength, validateAll } = useFormValidation()

const userEmail = ref('')
const password = ref('')
const submitError = ref('')

const handleSubmit = async () => {
  submitError.value = ''
  if (
    !validateAll([
      { field: 'email', value: userEmail.value, rules: [required('E-posta'), email] },
      { field: 'password', value: password.value, rules: [required('Şifre'), minLength('Şifre', 6)] }
    ])
  ) {
    return
  }

  try {
    await signIn(userEmail.value, password.value)
    const redirectPath = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    await navigateTo(redirectPath)
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'Giriş yapılamadı.'
  }
}
</script>

<template>
  <form class="auth-form" @submit.prevent="handleSubmit">
    <h1 class="auth-form__title">Giriş Yap</h1>
    <p class="auth-form__subtitle">Hesabınıza erişmek için bilgilerinizi girin.</p>

    <FormField label="E-posta" for-id="login-email" :error="errors.email" required>
      <BaseInput id="login-email" v-model="userEmail" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(errors.email)" />
    </FormField>

    <FormField label="Şifre" for-id="login-password" :error="errors.password" required>
      <BaseInput id="login-password" v-model="password" type="password" placeholder="••••••" :invalid="Boolean(errors.password)" />
    </FormField>

    <p v-if="submitError" class="auth-form__error">{{ submitError }}</p>

    <BaseButton type="submit" variant="primary" size="lg" block :loading="isLoading">
      Giriş Yap
    </BaseButton>

    <div class="auth-form__links">
      <NuxtLink to="/sifre-sifirla">Şifremi Unuttum</NuxtLink>
      <NuxtLink to="/kayit">Yeni Hesap Oluştur</NuxtLink>
    </div>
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

.auth-form__links {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-xs);
  color: var(--color-primary-dark);
  font-weight: 600;
}
</style>
