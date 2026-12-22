<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useHead({ title: 'Üye Ol — KitapYurdu Klon' })

const { signUp, isLoading } = useAuth()
const { errors, required, email, minLength, validateAll } = useFormValidation()

const fullName = ref('')
const userEmail = ref('')
const password = ref('')
const acceptTerms = ref(false)
const submitError = ref('')

const handleSubmit = async () => {
  submitError.value = ''
  if (
    !validateAll([
      { field: 'fullName', value: fullName.value, rules: [required('Ad Soyad'), minLength('Ad Soyad', 3)] },
      { field: 'email', value: userEmail.value, rules: [required('E-posta'), email] },
      { field: 'password', value: password.value, rules: [required('Şifre'), minLength('Şifre', 6)] }
    ])
  ) {
    return
  }

  if (!acceptTerms.value) {
    submitError.value = 'Devam etmek için kullanım koşullarını kabul etmelisiniz.'
    return
  }

  try {
    await signUp(fullName.value, userEmail.value, password.value)
    await navigateTo('/hesabim')
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'Kayıt işlemi başarısız oldu.'
  }
}
</script>

<template>
  <form class="auth-form" @submit.prevent="handleSubmit">
    <h1 class="auth-form__title">Üye Ol</h1>
    <p class="auth-form__subtitle">Hızlı alışveriş ve sipariş takibi için hesap oluşturun.</p>

    <FormField label="Ad Soyad" for-id="reg-name" :error="errors.fullName" required>
      <BaseInput id="reg-name" v-model="fullName" placeholder="Adınız Soyadınız" :invalid="Boolean(errors.fullName)" />
    </FormField>

    <FormField label="E-posta" for-id="reg-email" :error="errors.email" required>
      <BaseInput id="reg-email" v-model="userEmail" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(errors.email)" />
    </FormField>

    <FormField label="Şifre" for-id="reg-password" :error="errors.password" required>
      <BaseInput id="reg-password" v-model="password" type="password" placeholder="En az 6 karakter" :invalid="Boolean(errors.password)" />
    </FormField>

    <BaseCheckbox v-model="acceptTerms">
      <NuxtLink to="/kullanim-kosullari" class="terms-link">Kullanım koşullarını</NuxtLink> okudum ve kabul ediyorum.
    </BaseCheckbox>

    <p v-if="submitError" class="auth-form__error">{{ submitError }}</p>

    <BaseButton type="submit" variant="primary" size="lg" block :loading="isLoading">
      Hesap Oluştur
    </BaseButton>

    <p class="auth-form__switch">
      Zaten hesabınız var mı? <NuxtLink to="/giris">Giriş Yap</NuxtLink>
    </p>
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

.terms-link {
  color: var(--color-primary-dark);
  text-decoration: underline;
}

.auth-form__error {
  margin: 0;
  color: var(--color-danger);
  font-size: var(--text-xs);
}

.auth-form__switch {
  margin: 0;
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.auth-form__switch a {
  color: var(--color-primary-dark);
  font-weight: 700;
}
</style>
