<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const { user, updateUserProfile, signOutUser } = useAuth()
const toast = useToast()
const { errors, required, minLength, validateAll } = useFormValidation()

const displayName = ref(user.value?.displayName || '')
const phone = ref(user.value?.phone || '')

const handleSave = () => {
  if (
    !validateAll([
      { field: 'displayName', value: displayName.value, rules: [required('Ad Soyad'), minLength('Ad Soyad', 3)] }
    ])
  ) {
    return
  }
  updateUserProfile({ displayName: displayName.value.trim(), phone: phone.value.trim() })
  toast.success('Profil bilgileriniz güncellendi.')
}
</script>

<template>
  <div class="account-section">
    <div class="account-section__header">
      <h2>Profil Bilgilerim</h2>
      <BaseButton variant="outline" size="sm" @click="signOutUser">Çıkış Yap</BaseButton>
    </div>

    <div class="profile-meta">
      <BaseAvatar :name="user?.displayName || 'Okur'" size="lg" />
      <div>
        <strong>{{ user?.displayName }}</strong>
        <p>{{ user?.email }}</p>
      </div>
    </div>

    <form class="profile-form" @submit.prevent="handleSave">
      <FormField label="Ad Soyad" for-id="prof-name" :error="errors.displayName" required>
        <BaseInput id="prof-name" v-model="displayName" :invalid="Boolean(errors.displayName)" />
      </FormField>
      <FormField label="E-posta" for-id="prof-email">
        <BaseInput id="prof-email" :model-value="user?.email || ''" type="email" disabled />
      </FormField>
      <FormField label="Telefon" for-id="prof-phone">
        <BaseInput id="prof-phone" v-model="phone" type="tel" placeholder="05XX XXX XX XX" />
      </FormField>
      <BaseButton type="submit" variant="primary">Bilgileri Kaydet</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.account-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}

.account-section__header h2 {
  margin: 0;
  font-size: var(--text-xl);
}

.profile-meta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}

.profile-meta p {
  margin: 0.15rem 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 460px;
}
</style>
