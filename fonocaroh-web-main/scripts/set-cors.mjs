/**
 * Script para configurar CORS en Firebase Storage
 * Uso: node scripts/set-cors.mjs
 *
 * Requiere la variable de entorno NUXT_FIREBASE_SERVICE_ACCOUNT con el JSON
 * de la service account, o un archivo serviceAccountKey.json en la raíz del proyecto.
 */

import { initializeApp, cert } from 'firebase-admin/app'
import { getStorage } from 'firebase-admin/storage'
import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(__dirname, '..')

// Cargar .env si existe
const envPath = resolve(projectRoot, '.env')
if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, 'utf-8')
  for (const line of envContent.split('\n')) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) {
      const key = match[1].trim()
      const value = match[2].trim().replace(/^["']|["']$/g, '')
      if (!process.env[key]) {
        process.env[key] = value
      }
    }
  }
}

// Obtener credenciales
let credential
if (process.env.NUXT_FIREBASE_SERVICE_ACCOUNT) {
  credential = cert(JSON.parse(process.env.NUXT_FIREBASE_SERVICE_ACCOUNT))
} else {
  const keyPath = resolve(projectRoot, 'fonocaroh-1d138-firebase-adminsdk-fbsvc-9bc760dedf.json')
  if (existsSync(keyPath)) {
    credential = cert(JSON.parse(readFileSync(keyPath, 'utf-8')))
  } else {
    console.error('No se encontraron credenciales de Firebase.')
    console.error('Configura NUXT_FIREBASE_SERVICE_ACCOUNT en .env o coloca serviceAccountKey.json en la raíz.')
    process.exit(1)
  }
}

// Obtener storage bucket
const storageBucket = process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET
if (!storageBucket) {
  console.error('No se encontró NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET en las variables de entorno.')
  process.exit(1)
}

const app = initializeApp({ credential, storageBucket })

// Try default bucket first, then alternative names
const bucketNames = [
  null, // default bucket
  storageBucket,
  storageBucket.replace('.firebasestorage.app', '.appspot.com'),
  storageBucket.replace('.firebasestorage.app', ''),
]

let bucket
let success = false
for (const name of bucketNames) {
  try {
    bucket = name ? getStorage().bucket(name) : getStorage().bucket()
    await bucket.getMetadata()
    console.log('Bucket encontrado:', bucket.name)
    success = true
    break
  } catch (e) {
    console.log(`Bucket "${name || 'default'}" no encontrado: ${e.message}`)
  }
}

if (!success) {
  console.error('No se pudo encontrar el bucket.')
  process.exit(1)
}

const corsConfig = [
  {
    origin: ['http://localhost:3000', 'https://fonocaroh.com', 'https://www.fonocaroh.com'],
    method: ['GET', 'POST', 'PUT', 'DELETE', 'HEAD'],
    maxAgeSeconds: 3600,
    responseHeader: ['Content-Type', 'Authorization', 'Content-Length', 'x-goog-resumable']
  }
]

try {
  await bucket.setCorsConfiguration(corsConfig)
  console.log('CORS configurado exitosamente en el bucket:', bucket.name)
  console.log('Origenes permitidos:', corsConfig[0].origin.join(', '))
} catch (error) {
  console.error('Error al configurar CORS:', error.message)
  process.exit(1)
}

process.exit(0)
