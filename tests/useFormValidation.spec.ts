import { describe, expect, it } from 'vitest'
import { useFormValidation } from '~/composables/useFormValidation'

describe('useFormValidation', () => {
  it('required kuralı boş ve boşluklu değerleri reddeder', () => {
    const { required, validateField, errors } = useFormValidation()
    expect(validateField('name', '   ', [required('Ad Soyad')])).toBe(false)
    expect(errors.value.name).toBe('Ad Soyad alanı zorunludur.')

    expect(validateField('name', 'Ayşe Yılmaz', [required('Ad Soyad')])).toBe(true)
    expect(errors.value.name).toBeUndefined()
  })

  it('email kuralı geçersiz e-postaları reddeder, geçerliyi kabul eder', () => {
    const { email, validateField, errors } = useFormValidation()
    expect(validateField('email', 'hatali-mail', [email])).toBe(false)
    expect(errors.value.email).toBe('Geçerli bir e-posta adresi giriniz.')

    expect(validateField('email', 'okur@example.com', [email])).toBe(true)
    expect(errors.value.email).toBeUndefined()
  })

  it('minLength kuralı minimum karakter sayısını denetler', () => {
    const { minLength, validateField, errors } = useFormValidation()
    expect(validateField('password', '123', [minLength('Şifre', 6)])).toBe(false)
    expect(errors.value.password).toBe('Şifre en az 6 karakter olmalıdır.')

    expect(validateField('password', '123456', [minLength('Şifre', 6)])).toBe(true)
  })

  it('phone kuralı en az 10 rakam bekler', () => {
    const { phone, validateField } = useFormValidation()
    expect(validateField('phone', '0555 12', [phone])).toBe(false)
    expect(validateField('phone', '0555 123 45 67', [phone])).toBe(true)
  })

  it('validateAll tüm alanları kontrol eder ve clearErrors hataları temizler', () => {
    const { required, email, validateAll, clearErrors, errors } = useFormValidation()
    const ok = validateAll([
      { field: 'name', value: '', rules: [required('Ad')] },
      { field: 'email', value: 'test@site.com', rules: [email] }
    ])
    expect(ok).toBe(false)
    expect(Object.keys(errors.value)).toEqual(['name'])

    clearErrors()
    expect(errors.value).toEqual({})
  })
})
