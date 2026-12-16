import type { Firestore } from 'firebase/firestore'
import type { FirebaseStorage } from 'firebase/storage'
import type { Auth } from 'firebase/auth'

export const useFirebase = () => {
  const nuxtApp = useNuxtApp()

  // On server-side, the firebase.client plugin hasn't run, so $firebase is undefined
  if (!nuxtApp.$firebase) {
    return {
      db: null as unknown as Firestore,
      storage: null as unknown as FirebaseStorage,
      auth: null as unknown as Auth,
      isAvailable: false
    }
  }

  return {
    db: nuxtApp.$firebase.db as Firestore,
    storage: nuxtApp.$firebase.storage as FirebaseStorage,
    auth: nuxtApp.$firebase.auth as Auth,
    isAvailable: true
  }
}
