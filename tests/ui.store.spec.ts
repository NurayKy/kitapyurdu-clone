import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUiStore } from '~/stores/ui'

describe('useUiStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('mini sepet, mobil menü ve auth modal durumlarını açıp kapatır', () => {
    const ui = useUiStore()

    ui.openMiniCart()
    expect(ui.isMiniCartOpen).toBe(true)
    ui.closeMiniCart()
    expect(ui.isMiniCartOpen).toBe(false)

    ui.openMobileMenu()
    expect(ui.isMobileMenuOpen).toBe(true)
    ui.closeMobileMenu()
    expect(ui.isMobileMenuOpen).toBe(false)

    ui.openAuthModal('register')
    expect(ui.isAuthModalOpen).toBe(true)
    expect(ui.authModalTab).toBe('register')
    ui.closeAuthModal()
    expect(ui.isAuthModalOpen).toBe(false)
  })

  it('karanlık tema durumunu değiştirir', () => {
    const ui = useUiStore()
    expect(ui.isDark).toBe(false)
    ui.toggleTheme()
    expect(ui.isDark).toBe(true)
    ui.toggleTheme()
    expect(ui.isDark).toBe(false)
  })

  it('toast ekler ve kaldırır', () => {
    const ui = useUiStore()
    ui.addToast('Sepete eklendi', 'success', 0)
    expect(ui.toasts).toHaveLength(1)
    expect(ui.toasts[0]?.message).toBe('Sepete eklendi')

    const id = ui.toasts[0]!.id
    ui.removeToast(id)
    expect(ui.toasts).toHaveLength(0)
  })
})
