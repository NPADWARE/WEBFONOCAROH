// Firebase Admin helpers
// Uses createRequire to get a CJS require function in ESM context (Nitro)

import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

function getSafeRequire() {
  try {
    // import.meta.url can be an invalid path during Nitro prerender (e.g. "file:///_entry.js")
    // In that case, fall back to process.cwd()
    let baseUrl = import.meta.url
    if (baseUrl && baseUrl.startsWith('file://') && !baseUrl.startsWith('file:///')) {
      // Invalid file URL - use cwd instead
      baseUrl = 'file:///' + resolve(process.cwd(), '_virtual.js').replace(/\\/g, '/')
    }
    try {
      // Validate the URL is resolvable
      fileURLToPath(baseUrl)
    } catch {
      baseUrl = 'file:///' + resolve(process.cwd(), '_virtual.js').replace(/\\/g, '/')
    }
    return createRequire(baseUrl)
  } catch {
    return createRequire(resolve(process.cwd(), '_virtual.js'))
  }
}

const _require = getSafeRequire()

let _app: any = null

export function getAdminApp() {
  if (_app) return _app

  try {
    const adminApp = _require('firebase-admin/app')

    if (adminApp.getApps().length > 0) {
      _app = adminApp.getApps()[0]
      return _app
    }

    const config = useRuntimeConfig()

    if (config.firebaseServiceAccount) {
      const raw = config.firebaseServiceAccount
      const serviceAccount = typeof raw === 'string' ? JSON.parse(raw) : raw
      _app = adminApp.initializeApp({ credential: adminApp.cert(serviceAccount) })
    } else {
      _app = adminApp.initializeApp()
    }

    return _app
  } catch (error: any) {
    if (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_MODULE_NOT_FOUND') {
      console.warn('firebase-admin is not installed. Server-side Firebase operations unavailable.')
      return null
    }
    throw error
  }
}

export function getAdminFirestore() {
  const app = getAdminApp()
  if (!app) throw new Error('Firebase Admin not initialized')
  return _require('firebase-admin/firestore').getFirestore()
}

export function getFieldValue() {
  return _require('firebase-admin/firestore').FieldValue
}

export function getAdminStorage() {
  const app = getAdminApp()
  if (!app) return null
  return _require('firebase-admin/storage').getStorage()
}
