<script setup lang="ts">
const ui = useUiStore()
const { signIn, signUp, isLoading } = useAuth()
const toast = useToast()
const { errors, required, email, minLength, validateAll, clearErrors } = useFormValidation()

const fullName = ref('')
const userEmail = ref('')
const password = ref('')
const submitError = ref('')

const isLoginTab = computed(() => ui.authModalTab === 'login')

watch(() => ui.authModalTab, () => {
  clearErrors()
  submitError.value = ''
})

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && ui.isAuthModalOpen) {
    ui.closeAuthModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const handleSubmit = async () => {
  submitError.value = ''
  const checks = isLoginTab.value
    ? [
        { field: 'email', value: userEmail.value, rules: [required('E-posta'), email] },
        { field: 'password', value: password.value, rules: [required('Şifre'), minLength('Şifre', 6)] }
      ]
    : [
        { field: 'fullName', value: fullName.value, rules: [required('Ad Soyad'), minLength('Ad Soyad', 3)] },
        { field: 'email', value: userEmail.value, rules: [required('E-posta'), email] },
        { field: 'password', value: password.value, rules: [required('Şifre'), minLength('Şifre', 6)] }
      ]

  if (!validateAll(checks)) return

  try {
    if (isLoginTab.value) {
      await signIn(userEmail.value, password.value)
    } else {
      await signUp(fullName.value, userEmail.value, password.value)
    }
    ui.closeAuthModal()
    fullName.value = ''
    userEmail.value = ''
    password.value = ''
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'İşlem başarısız oldu.'
    toast.error(submitError.value)
  }
}
</script>

<template>
  <div v-if="ui.isAuthModalOpen" class="modal-backdrop" @click.self="ui.closeAuthModal()">
    <div class="auth-modal" role="dialog" aria-modal="true" aria-label="Kullanıcı girişi">
      <div class="auth-modal__header">
        <div class="auth-modal__tabs">
          <button
            type="button"
            :class="['auth-modal__tab', { 'auth-modal__tab--active': isLoginTab }]"
            @click="ui.authModalTab = 'login'"
          >
            Giriş Yap
          </button>
          <button
            type="button"
            :class="['auth-modal__tab', { 'auth-modal__tab--active': !isLoginTab }]"
            @click="ui.authModalTab = 'register'"
          >
            Üye Ol
          </button>
        </div>
        <button type="button" class="auth-modal__close" aria-label="Kapat" @click="ui.closeAuthModal()">
          <BaseIcon name="close" :size="20" />
        </button>
      </div>

      <form class="auth-modal__form" @submit.prevent="handleSubmit">
        <FormField v-if="!isLoginTab" label="Ad Soyad" for-id="modal-name" :error="errors.fullName" required>
          <BaseInput
            id="modal-name"
            v-model="fullName"
            placeholder="Adınız ve soyadınız"
            :invalid="Boolean(errors.fullName)"
          />
        </FormField>

        <FormField label="E-posta" for-id="modal-email" :error="errors.email" required>
          <BaseInput
            id="modal-email"
            v-model="userEmail"
            type="email"
            placeholder="ornek@eposta.com"
            :invalid="Boolean(errors.email)"
          />
        </FormField>

        <FormField label="Şifre" for-id="modal-password" :error="errors.password" required>
          <BaseInput
            id="modal-password"
            v-model="password"
            type="password"
            placeholder="En az 6 karakter"
            :invalid="Boolean(errors.password)"
          />
        </FormField>

        <p v-if="submitError" class="auth-modal__error">{{ submitError }}</p>

        <BaseButton type="submit" variant="primary" size="lg" block :loading="isLoading">
          {{ isLoginTab ? 'Giriş Yap' : 'Hesap Oluştur' }}
        </BaseButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.auth-modal {
  width: 100%;
  max-width: 420px;
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.auth-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  padding: 0 var(--space-4);
}

.auth-modal__tabs {
  display: flex;
  gap: var(--space-4);
}

.auth-modal__tab {
  border: none;
  background: transparent;
  padding: var(--space-4) 0;
  font-weight: 700;
  color: var(--color-text-muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
}

.auth-modal__tab--active {
  color: var(--color-primary-dark);
  border-bottom-color: var(--color-primary);
}

.auth-modal__close {
  border: none;
  background: transparent;
  cursor: pointer;
}

.auth-modal__form {
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.auth-modal__error {
  margin: 0;
  color: var(--color-danger);
  font-size: var(--text-xs);
}
</style>
