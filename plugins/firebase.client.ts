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

  let firebase: FirebaseClientServices = {
    app: null,
    auth: null,
    db: null,
    isConfigured: false
  }

  if (isConfigured) {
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

    firebase = {
      app,
      auth: getAuth(app),
      db: getFirestore(app),
      isConfigured: true
    }
  }

  return {
    provide: {
      firebase
    }
  }
})
