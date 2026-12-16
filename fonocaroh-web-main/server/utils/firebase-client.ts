// Client Firebase SDK used server-side for public, read-only catalog data
// (courses/products). Avoids firebase-admin, whose dynamic requires don't
// reliably bundle into the Nitro server output on Cloud Run.
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getFirestore, type Firestore } from 'firebase/firestore'

let _app: FirebaseApp | null = null
let _db: Firestore | null = null

export function getPublicFirestore(): Firestore {
  if (_db) return _db

  const config = useRuntimeConfig()
  const firebaseConfig = {
    apiKey: config.public.firebase.apiKey,
    authDomain: config.public.firebase.authDomain,
    projectId: config.public.firebase.projectId,
    storageBucket: config.public.firebase.storageBucket,
    messagingSenderId: config.public.firebase.messagingSenderId,
    appId: config.public.firebase.appId
  }

  _app = getApps().length ? getApps()[0]! : initializeApp(firebaseConfig)
  _db = getFirestore(_app)
  return _db
}
