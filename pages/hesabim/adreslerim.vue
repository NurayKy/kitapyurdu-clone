<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const auth = useAuthStore()
const toast = useToast()
const { errors, required, phone, minLength, validateAll, clearErrors } = useFormValidation()

const isModalOpen = ref(false)
const editingId = ref<string | null>(null)

const form = ref({
  title: '',
  recipientName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  neighborhood: '',
  fullAddress: '',
  isDefault: false
})

const openAddModal = () => {
  editingId.value = null
  clearErrors()
  form.value = {
    title: '',
    recipientName: auth.user?.displayName || '',
    phone: '',
    city: 'İstanbul',
    district: '',
    neighborhood: '',
    fullAddress: '',
    isDefault: auth.addresses.length === 0
  }
  isModalOpen.value = true
}

const openEditModal = (addr: Address) => {
  editingId.value = addr.id
  clearErrors()
  form.value = {
    title: addr.title,
    recipientName: addr.recipientName,
    phone: addr.phone,
    city: addr.city,
    district: addr.district,
    neighborhood: addr.neighborhood,
    fullAddress: addr.fullAddress,
    isDefault: addr.isDefault
  }
  isModalOpen.value = true
}

const handleSave = () => {
  if (
    !validateAll([
      { field: 'title', value: form.value.title, rules: [required('Adres başlığı')] },
      { field: 'recipientName', value: form.value.recipientName, rules: [required('Alıcı adı')] },
      { field: 'phone', value: form.value.phone, rules: [required('Telefon'), phone] },
      { field: 'district', value: form.value.district, rules: [required('İlçe')] },
      { field: 'fullAddress', value: form.value.fullAddress, rules: [required('Açık adres'), minLength('Açık adres', 10)] }
    ])
  ) {
    return
  }

  if (editingId.value) {
    auth.updateAddress(editingId.value, form.value)
    toast.success('Adres güncellendi.')
  } else {
    auth.addAddress(form.value)
    toast.success('Yeni adres eklendi.')
  }
  isModalOpen.value = false
}

const handleDelete = (id: string) => {
  auth.removeAddress(id)
  toast.info('Adres silindi.')
}
</script>

<template>
  <div>
    <div class="addr-header">
      <h2>Adreslerim</h2>
      <BaseButton variant="primary" size="sm" @click="openAddModal">+ Yeni Adres Ekle</BaseButton>
    </div>

    <div v-if="auth.addresses.length" class="addr-grid">
      <article v-for="addr in auth.addresses" :key="addr.id" class="addr-card">
        <div class="addr-card__top">
          <strong>{{ addr.title }}</strong>
          <BaseBadge v-if="addr.isDefault" variant="success" size="sm">Varsayılan</BaseBadge>
        </div>
        <p class="addr-card__name">{{ addr.recipientName }} · {{ addr.phone }}</p>
        <p class="addr-card__text">{{ addr.fullAddress }} — {{ addr.district }} / {{ addr.city }}</p>
        <div class="addr-card__actions">
          <BaseButton variant="outline" size="sm" @click="openEditModal(addr)">Düzenle</BaseButton>
          <BaseButton variant="ghost" size="sm" @click="handleDelete(addr.id)">Sil</BaseButton>
        </div>
      </article>
    </div>

    <EmptyState
      v-else
      title="Kayıtlı adresiniz yok"
      description="Siparişlerinizi hızlıca tamamlamak için bir teslimat adresi ekleyebilirsiniz."
      action-label="Adres Ekle"
      @action="openAddModal"
    />

    <!-- Adres ekle/düzenle modalı -->
    <div v-if="isModalOpen" class="modal-overlay" @click.self="isModalOpen = false">
      <form class="addr-modal" role="dialog" aria-modal="true" @submit.prevent="handleSave">
        <h3>{{ editingId ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h3>
        <div class="addr-form-grid">
          <FormField label="Adres Başlığı" for-id="m-title" :error="errors.title" required>
            <BaseInput id="m-title" v-model="form.title" placeholder="Ev, İş..." />
          </FormField>
          <FormField label="Alıcı Adı" for-id="m-name" :error="errors.recipientName" required>
            <BaseInput id="m-name" v-model="form.recipientName" />
          </FormField>
          <FormField label="Telefon" for-id="m-phone" :error="errors.phone" required>
            <BaseInput id="m-phone" v-model="form.phone" type="tel" />
          </FormField>
          <FormField label="İlçe" for-id="m-district" :error="errors.district" required>
            <BaseInput id="m-district" v-model="form.district" />
          </FormField>
        </div>
        <FormField label="Açık Adres" for-id="m-full" :error="errors.fullAddress" required>
          <BaseTextarea id="m-full" v-model="form.fullAddress" :rows="3" />
        </FormField>
        <BaseCheckbox v-model="form.isDefault" label="Varsayılan teslimat adresi yap" />
        <div class="addr-modal__actions">
          <BaseButton variant="outline" @click="isModalOpen = false">İptal</BaseButton>
          <BaseButton type="submit" variant="primary">Kaydet</BaseButton>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.addr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}

.addr-header h2 {
  margin: 0;
  font-size: var(--text-xl);
}

.addr-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.addr-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.addr-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.addr-card__name,
.addr-card__text {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.addr-card__actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.addr-modal {
  width: 100%;
  max-width: 520px;
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.addr-modal h3 {
  margin: 0;
}

.addr-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.addr-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
}

@media (max-width: 700px) {
  .addr-grid,
  .addr-form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
