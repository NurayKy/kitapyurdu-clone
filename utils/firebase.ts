import type { FirebaseClientServices } from '~/plugins/firebase.client'

/**
 * İstemci tarafında yapılandırılmış Firebase servislerini döndürür.
 * SSR sırasında veya Firebase anahtarları girilmemişse null döner.
 */
export function getFirebaseClient(): FirebaseClientServices | null {
  if (!import.meta.client) return null
  const nuxtApp = useNuxtApp()
  const fb = nuxtApp.$firebase as FirebaseClientServices | undefined
  if (!fb?.isConfigured || !fb.db) return null
  return fb
}

/**
 * Aktif Firebase Auth oturumuna sahip kullanıcı UID'sini döndürür.
 * Demo/misafir kullanıcılar için null döner (böylece Firestore güvenlik kuralları ihlal edilmez).
 */
export function getAuthenticatedFirebaseUid(): string | null {
  const fb = getFirebaseClient()
  if (!fb?.auth?.currentUser) return null
  return fb.auth.currentUser.uid
}

/**
 * Firestore yazma/okuma hatalarını uygulamayı kırmadan geliştirme konsoluna kaydeder.
 */
export function logFirestoreError(context: string, err: unknown): void {
  if (import.meta.dev) {
    console.warn(`[Firestore:${context}]`, err)
  }
}
