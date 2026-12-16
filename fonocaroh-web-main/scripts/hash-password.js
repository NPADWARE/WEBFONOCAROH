#!/usr/bin/env node

/**
 * Script para generar hash bcrypt de contraseñas
 * Uso: node scripts/hash-password.js "tu_contraseña"
 */

import bcrypt from 'bcrypt'

const password = process.argv[2]

if (!password) {
  console.error('❌ Error: Debes proporcionar una contraseña')
  console.log('📝 Uso: node scripts/hash-password.js "tu_contraseña"')
  console.log('📝 Ejemplo: node scripts/hash-password.js "FonoAdmin2024!"')
  process.exit(1)
}

if (password.length < 8) {
  console.error('❌ Error: La contraseña debe tener al menos 8 caracteres')
  process.exit(1)
}

const saltRounds = 12 // Alto nivel de seguridad

try {
  console.log('🔒 Generando hash bcrypt...')
  const hash = await bcrypt.hash(password, saltRounds)

  console.log('\n✅ Hash generado exitosamente:')
  console.log('📋 Agrega esta línea a tu archivo .env:')
  console.log(`ADMIN_PASSWORD_HASH=${hash}`)

  console.log('\n🔧 Para verificar que funciona:')
  const isValid = await bcrypt.compare(password, hash)
  console.log(`✓ Verificación: ${isValid ? 'CORRECTO' : 'ERROR'}`)

} catch (error) {
  console.error('❌ Error generando hash:', error.message)
  process.exit(1)
}