import { computed, ref } from 'vue'
import { vi } from 'vitest'

// Nuxt auto-import edilen Vue fonksiyonlarını test ortamına tanıt
Object.assign(globalThis, { ref, computed })

// Firestore bağlantılarını testlerde devre dışı bırak
vi.mock('~/utils/firebase', () => ({
  getAuthenticatedFirebaseUid: () => null,
  getFirebaseClient: () => null,
  logFirestoreError: () => {}
}))
