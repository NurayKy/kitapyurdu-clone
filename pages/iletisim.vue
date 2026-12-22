<script setup lang="ts">
useSeoMeta({
  title: 'İletişim — KitapYurdu Klon',
  description: 'Örnek iletişim bilgileri ve mesaj formu.',
  ogTitle: 'İletişim — KitapYurdu Klon',
  ogDescription: 'Örnek iletişim bilgileri ve mesaj formu.',
  ogType: 'website'
})

const toast = useToast()
const { errors, required, email, validateAll, clearErrors } = useFormValidation()

const fullName = ref('')
const userEmail = ref('')
const message = ref('')
const submitted = ref(false)

const handleSubmit = () => {
  if (
    !validateAll([
      { field: 'fullName', value: fullName.value, rules: [required('Ad Soyad')] },
      { field: 'email', value: userEmail.value, rules: [required('E-posta'), email] },
      { field: 'message', value: message.value, rules: [required('Mesaj')] }
    ])
  ) {
    return
  }
  submitted.value = true
  fullName.value = ''
  userEmail.value = ''
  message.value = ''
  clearErrors()
  toast.success('Mesajınız alındı (demo).')
}
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]" />
    <article class="static-card">
      <h1>İletişim</h1>
      <p class="static-lead">
        Sorularınız veya geri bildirimleriniz için aşağıdaki demo iletişim formunu kullanabilirsiniz.
      </p>

      <form class="contact-form" @submit.prevent="handleSubmit">
        <FormField label="Ad Soyad" for-id="c-name" :error="errors.fullName" required>
          <BaseInput id="c-name" v-model="fullName" :invalid="Boolean(errors.fullName)" />
        </FormField>
        <FormField label="E-posta" for-id="c-email" :error="errors.email" required>
          <BaseInput id="c-email" v-model="userEmail" type="email" :invalid="Boolean(errors.email)" />
        </FormField>
        <FormField label="Mesajınız" for-id="c-msg" :error="errors.message" required>
          <BaseTextarea id="c-msg" v-model="message" :rows="5" :invalid="Boolean(errors.message)" />
        </FormField>
        <BaseButton type="submit" variant="primary">Mesaj Gönder</BaseButton>
        <p v-if="submitted" class="contact-success">Mesajınız başarıyla kaydedildi (simülasyon).</p>
      </form>
    </article>
  </div>
</template>

<style scoped>
.static-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-8);
  max-width: 720px;
}

.static-card h1 {
  margin: 0 0 var(--space-3);
  border-left: 4px solid var(--color-primary);
  padding-left: var(--space-3);
}

.static-lead {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  margin-bottom: var(--space-5);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact-success {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-success-dark);
  font-weight: 600;
}
</style>
