#!/usr/bin/env node

/**
 * Script para testing completo del sistema
 * Uso: node scripts/test-system.js
 */

import bcrypt from 'bcrypt'

async function testSecurity() {
  console.log('🔒 Testing seguridad...')

  try {
    // Test 1: Bcrypt funcionando
    const testPassword = 'TestPassword123!'
    const hash = await bcrypt.hash(testPassword, 12)
    const isValid = await bcrypt.compare(testPassword, hash)

    if (isValid) {
      console.log('   ✅ Bcrypt: Hash y verificación funcionando')
    } else {
      console.log('   ❌ Bcrypt: Error en hash/verificación')
      return false
    }

    // Test 2: JWT Secret configurado
    const jwtSecret = process.env.JWT_SECRET
    if (jwtSecret && jwtSecret.length >= 32 && !jwtSecret.includes('tu_jwt_secret')) {
      console.log('   ✅ JWT Secret: Configurado correctamente')
    } else {
      console.log('   ❌ JWT Secret: No configurado o inseguro')
      return false
    }

    // Test 3: Admin password hash configurado
    const adminHash = process.env.ADMIN_PASSWORD_HASH
    if (adminHash && adminHash.startsWith('$2b$') && adminHash !== '$2b$10$your_bcrypt_hash_here') {
      console.log('   ✅ Admin Password: Hash configurado')
    } else {
      console.log('   ❌ Admin Password: Hash no configurado')
      return false
    }

    return true
  } catch (error) {
    console.log('   ❌ Error en tests de seguridad:', error.message)
    return false
  }
}

async function testPayments() {
  console.log('\n💳 Testing configuración de pagos...')

  try {
    // Test 1: Mercado Pago
    const mpPublicKey = process.env.NUXT_PUBLIC_MP_PUBLIC_KEY
    const mpAccessToken = process.env.NUXT_MP_ACCESS_TOKEN

    if (mpPublicKey && mpAccessToken &&
        mpPublicKey !== 'TEST-your-public-key' &&
        mpAccessToken !== 'TEST-your-access-token') {
      console.log('   ✅ Mercado Pago: Credenciales configuradas')
    } else {
      console.log('   ⚠️  Mercado Pago: Usando credenciales por defecto (cambiar para producción)')
    }

    // Test 2: WebPay
    const webpayCommerceCode = process.env.NUXT_WEBPAY_COMMERCE_CODE
    const webpayEnvironment = process.env.NUXT_WEBPAY_ENVIRONMENT

    if (webpayCommerceCode && webpayEnvironment) {
      console.log('   ✅ WebPay Plus: Configuración básica presente')
    } else {
      console.log('   ⚠️  WebPay Plus: Configuración incompleta')
    }

    return true
  } catch (error) {
    console.log('   ❌ Error en tests de pagos:', error.message)
    return false
  }
}

async function testDatabase() {
  console.log('\n🗄️ Testing base de datos...')

  try {
    const { testConnection, executeQuery } = await import('../server/utils/database.js')

    // Test 1: Conexión
    const isConnected = await testConnection()
    if (isConnected) {
      console.log('   ✅ Conexión: Base de datos accesible')
    } else {
      console.log('   ❌ Conexión: No se pudo conectar')
      return false
    }

    // Test 2: Tabla de descuentos
    try {
      const discounts = await executeQuery('SELECT COUNT(*) as count FROM discount_rules')
      const count = discounts[0].count

      if (count > 0) {
        console.log(`   ✅ Descuentos: ${count} reglas configuradas`)
      } else {
        console.log('   ⚠️  Descuentos: No hay reglas configuradas')
      }
    } catch (error) {
      console.log('   ❌ Descuentos: Tabla no existe o error de acceso')
      return false
    }

    return true
  } catch (error) {
    console.log('   ❌ Error en tests de base de datos:', error.message)
    console.log('   💡 Ejecuta: node scripts/init-database.js')
    return false
  }
}

async function testEnvironment() {
  console.log('\n🌍 Testing variables de entorno...')

  const requiredVars = [
    'JWT_SECRET',
    'ADMIN_EMAIL',
    'ADMIN_PASSWORD_HASH',
    'NUXT_PUBLIC_BASE_URL'
  ]

  const optionalVars = [
    'DB_HOST',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME',
    'NUXT_PUBLIC_MP_PUBLIC_KEY',
    'NUXT_MP_ACCESS_TOKEN'
  ]

  let allRequired = true

  console.log('   📋 Variables requeridas:')
  for (const varName of requiredVars) {
    const value = process.env[varName]
    if (value && value.length > 0) {
      console.log(`   ✅ ${varName}: Configurado`)
    } else {
      console.log(`   ❌ ${varName}: No configurado`)
      allRequired = false
    }
  }

  console.log('\n   📋 Variables opcionales:')
  for (const varName of optionalVars) {
    const value = process.env[varName]
    if (value && value.length > 0) {
      console.log(`   ✅ ${varName}: Configurado`)
    } else {
      console.log(`   ⚠️  ${varName}: No configurado`)
    }
  }

  return allRequired
}

async function runAllTests() {
  console.log('🧪 TESTING COMPLETO DEL SISTEMA FONOCAROH')
  console.log('=' .repeat(50))

  // Verificar que estamos en el directorio correcto
  const { existsSync } = await import('fs')
  if (!existsSync('package.json')) {
    console.error('❌ Ejecuta este script desde la raíz del proyecto')
    process.exit(1)
  }

  const results = []

  results.push(await testEnvironment())
  results.push(await testSecurity())
  results.push(await testPayments())
  results.push(await testDatabase())

  console.log('\n' + '=' .repeat(50))
  console.log('📊 RESUMEN DE TESTS')

  const passed = results.filter(Boolean).length
  const total = results.length

  if (passed === total) {
    console.log('🎉 ¡TODOS LOS TESTS PASARON!')
    console.log('✅ El sistema está listo para producción')
    console.log('\n📋 Próximos pasos:')
    console.log('   1. npm run build')
    console.log('   2. Configurar servidor de producción')
    console.log('   3. Configurar SSL/HTTPS')
    console.log('   4. Configurar dominio personalizado')
    process.exit(0)
  } else {
    console.log(`❌ ${total - passed} de ${total} tests fallaron`)
    console.log('🔧 Revisa las configuraciones marcadas con ❌')
    console.log('\n📚 Documentación:')
    console.log('   • Variables de entorno: .env.example')
    console.log('   • Base de datos: node scripts/init-database.js')
    console.log('   • Contraseñas: node scripts/hash-password.js')
    process.exit(1)
  }
}

// Ejecutar si es llamado directamente
if (import.meta.url === `file://${process.argv[1]}`) {
  runAllTests()
}