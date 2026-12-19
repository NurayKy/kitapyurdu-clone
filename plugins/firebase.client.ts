import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseClientServices {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  isConfigured: boolean
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const {
    firebaseApiKey,
    firebaseAuthDomain,
    firebaseProjectId,
    firebaseStorageBucket,
    firebaseMessagingSenderId,
    firebaseAppId
  } = config.public

  const isConfigured = Boolean(
    firebaseApiKey &&
    firebaseAuthDomain &&
    firebaseProjectId &&
    !firebaseApiKey.startsWith('your-')
  )

  if (!isConfigured) {
    return {
      provide: {
        firebase: {
          app: null,
          auth: null,
          db: null,
          isConfigured: false
        } satisfies FirebaseClientServices
      }
    }
  }

  const app = getApps().length
    ? getApps()[0]!
    : initializeApp({
        apiKey: firebaseApiKey,
        authDomain: firebaseAuthDomain,
        projectId: firebaseProjectId,
        storageBucket: firebaseStorageBucket,
        messagingSenderId: firebaseMessagingSenderId,
        appId: firebaseAppId
      })

  const auth = getAuth(app)
  const db = getFirestore(app)

  return {
    provide: {
      firebase: {
        app,
        auth,
        db,
        isConfigured: true
      } satisfies FirebaseClientServices
    }
  }
})
