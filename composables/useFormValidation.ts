export type ValidatorFn = (value: string) => string | null

export function useFormValidation() {
  const errors = ref<Record<string, string>>({})

  const required = (label: string): ValidatorFn => (value: string) => {
    return value.trim().length > 0 ? null : `${label} alanı zorunludur.`
  }

  const email: ValidatorFn = (value: string) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value.trim()) ? null : 'Geçerli bir e-posta adresi giriniz.'
  }

  const minLength = (label: string, min: number): ValidatorFn => (value: string) => {
    return value.trim().length >= min ? null : `${label} en az ${min} karakter olmalıdır.`
  }

  const phone: ValidatorFn = (value: string) => {
    const digits = value.replace(/\D/g, '')
    return digits.length >= 10 ? null : 'Geçerli bir telefon numarası giriniz.'
  }

  const validateField = (field: string, value: string, rules: ValidatorFn[]): boolean => {
    for (const rule of rules) {
      const result = rule(value)
      if (result) {
        errors.value = { ...errors.value, [field]: result }
        return false
      }
    }
    const next = { ...errors.value }
    delete next[field]
    errors.value = next
    return true
  }

  const validateAll = (
    checks: Array<{ field: string; value: string; rules: ValidatorFn[] }>
  ): boolean => {
    let valid = true
    for (const item of checks) {
      if (!validateField(item.field, item.value, item.rules)) {
        valid = false
      }
    }
    return valid
  }

  const clearErrors = () => {
    errors.value = {}
  }

  return {
    errors,
    required,
    email,
    minLength,
    phone,
    validateField,
    validateAll,
    clearErrors
  }
}
