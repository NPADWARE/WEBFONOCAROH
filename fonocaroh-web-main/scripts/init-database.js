#!/usr/bin/env node

/**
 * Script para inicializar la base de datos con las tablas necesarias
 * Uso: node scripts/init-database.js
 */

import { readFileSync } from 'fs'
import { join } from 'path'
import { executeQuery, testConnection } from '../server/utils/database.js'

async function initDatabase() {
  console.log('🚀 Iniciando configuración de base de datos...\n')

  try {
    // Probar conexión
    console.log('📡 Probando conexión a la base de datos...')
    const isConnected = await testConnection()

    if (!isConnected) {
      console.error('❌ No se pudo conectar a la base de datos')
      console.log('📋 Verifica tu configuración en el archivo .env:')
      console.log('   DB_HOST=localhost')
      console.log('   DB_USER=tu_usuario')
      console.log('   DB_PASSWORD=tu_password')
      console.log('   DB_NAME=fonocaroh')
      process.exit(1)
    }

    console.log('✅ Conexión exitosa\n')

    // Ejecutar migraciones
    console.log('📄 Ejecutando migraciones...')

    const migrationPath = join(process.cwd(), 'database', 'migrations', '001_create_discount_rules.sql')
    const migrationSQL = readFileSync(migrationPath, 'utf-8')

    // Dividir por statements (separados por ;)
    const statements = migrationSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0)

    for (const statement of statements) {
      if (statement.toLowerCase().includes('create table')) {
        const tableName = statement.match(/create table (?:if not exists )?`?(\w+)`?/i)?.[1]
        console.log(`📋 Creando tabla: ${tableName}`)
      } else if (statement.toLowerCase().includes('insert into')) {
        console.log('📝 Insertando datos iniciales...')
      } else if (statement.toLowerCase().includes('create index')) {
        console.log('🔍 Creando índices...')
      }

      await executeQuery(statement)
    }

    console.log('\n✅ Base de datos inicializada correctamente')
    console.log('\n📊 Resumen:')
    console.log('   • Tabla discount_rules creada')
    console.log('   • 4 reglas de descuento por defecto insertadas')
    console.log('   • Índices de optimización creados')

    // Verificar datos
    console.log('\n🔍 Verificando datos insertados...')
    const discounts = await executeQuery('SELECT name, min_items, percentage FROM discount_rules ORDER BY min_items')

    console.log('\n📋 Reglas de descuento configuradas:')
    discounts.forEach(discount => {
      console.log(`   • ${discount.name}: ${discount.percentage}% para ${discount.min_items}+ productos`)
    })

    console.log('\n🎉 ¡Configuración completa! El sistema está listo para usar.')

  } catch (error) {
    console.error('\n❌ Error durante la inicialización:', error.message)

    if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('\n💡 La base de datos no existe. Créala manualmente:')
      console.log('   mysql -u root -p')
      console.log('   CREATE DATABASE fonocaroh;')
      console.log('   quit')
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\n💡 Problema de permisos. Verifica:')
      console.log('   • Usuario y contraseña correctos en .env')
      console.log('   • El usuario tiene permisos en la base de datos')
    } else if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 No se pudo conectar al servidor MySQL:')
      console.log('   • ¿Está MySQL ejecutándose?')
      console.log('   • ¿El puerto y host son correctos?')
    }

    process.exit(1)
  }
}

// Ejecutar si es llamado directamente
if (import.meta.url === `file://${process.argv[1]}`) {
  initDatabase()
}