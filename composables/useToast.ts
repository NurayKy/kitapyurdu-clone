export function useToast() {
  const ui = useUiStore()

  return {
    toasts: computed(() => ui.toasts),
    success: (message: string) => ui.addToast(message, 'success'),
    error: (message: string) => ui.addToast(message, 'error', 4500),
    info: (message: string) => ui.addToast(message, 'info'),
    warning: (message: string) => ui.addToast(message, 'warning'),
    remove: (id: string) => ui.removeToast(id)
  }
}
