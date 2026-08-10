/**
 * Script para eliminar y recrear todas las tablas
 * Ejecutar con: npx ts-node scripts/drop-and-recreate-tables.ts
 */

import { config } from 'dotenv';
import { resolve } from 'path';
import { existsSync } from 'fs';
import { appDataSource } from '../src/infrastructure/persistence/typeorm/typeorm.config';

// Cargar variables de entorno
const env = process.env.NODE_ENV || 'development';
const envFile = resolve(process.cwd(), `.env.${env}`);
const defaultEnvFile = resolve(process.cwd(), '.env');

if (existsSync(envFile)) {
  config({ path: envFile });
  console.log(`✓ Loaded environment from .env.${env}`);
} else if (existsSync(defaultEnvFile)) {
  config({ path: defaultEnvFile });
  console.log(`✓ Loaded environment from .env (fallback)`);
}

async function dropAndRecreateTables() {
  try {
    console.log('\n=== Database Reset Script ===\n');
    console.log('Connecting to database...');
    
    // Inicializar conexión
    if (!appDataSource.isInitialized) {
      await appDataSource.initialize();
    }
    
    console.log('✓ Connected to database');
    console.log('\n⚠ WARNING: This will DROP all existing tables!');
    console.log('Dropping all tables...\n');
    
    // Eliminar todas las tablas
    await appDataSource.dropDatabase();
    console.log('✓ All tables dropped');
    
    // Sincronizar esquema (crear nuevas tablas)
    console.log('\nCreating new tables with TypeORM synchronize...');
    await appDataSource.synchronize(true);
    console.log('✓ New tables created successfully');
    
    console.log('\n=== Database Reset Complete ===\n');
    console.log('All tables have been recreated with the new naming convention (tcrm_ prefix)');
    
  } catch (error) {
    console.error('\n✗ Error:', error);
    process.exit(1);
  } finally {
    if (appDataSource.isInitialized) {
      await appDataSource.destroy();
      console.log('\n✓ Database connection closed');
    }
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  dropAndRecreateTables();
}

export { dropAndRecreateTables };










