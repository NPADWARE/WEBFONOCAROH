// Re-use the safe require from firebase-admin utils is not ideal since
// they are separate concerns. Instead, create a lazy-loaded MP instance.

import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

let _mpModule: any = null

function getMpRequire() {
  try {
    let baseUrl = import.meta.url
    try {
      fileURLToPath(baseUrl)
    } catch {
      baseUrl = 'file:///' + resolve(process.cwd(), '_virtual.js').replace(/\\/g, '/')
    }
    return createRequire(baseUrl)
  } catch {
    return createRequire(resolve(process.cwd(), '_virtual.js'))
  }
}

export function getMercadoPago() {
  if (!_mpModule) {
    const req = getMpRequire()
    _mpModule = req('mercadopago')
  }
  return _mpModule
}
