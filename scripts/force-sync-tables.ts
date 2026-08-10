/**
 * Script para forzar la sincronización de tablas
 * Ejecutar con: npx ts-node scripts/force-sync-tables.ts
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

async function forceSyncTables() {
  try {
    console.log('\n=== Force Database Synchronization ===\n');
    console.log('Connecting to database...');
    const options = appDataSource.options as any;
    console.log(`Host: ${options.host || 'N/A'}`);
    console.log(`Database: ${options.database || 'N/A'}`);
    console.log(`User: ${options.username || 'N/A'}`);
    
    // Inicializar conexión
    if (!appDataSource.isInitialized) {
      await appDataSource.initialize();
      console.log('✓ Connected to database');
    } else {
      console.log('✓ Already connected to database');
    }
    
    // Forzar sincronización
    console.log('\n🔄 Forcing schema synchronization...');
    await appDataSource.synchronize(false); // false = no eliminar tablas existentes
    
    console.log('✓ Schema synchronized successfully');
    
    // Verificar tablas creadas
    const queryRunner = appDataSource.createQueryRunner();
    const tables = await queryRunner.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name LIKE 'tcrm_%'
      ORDER BY table_name;
    `);
    
    console.log('\n📊 Tables with "tcrm_" prefix found:');
    if (tables.length > 0) {
      tables.forEach((table: any) => {
        console.log(`  ✓ ${table.table_name}`);
      });
    } else {
      console.log('  ⚠ No tables found with "tcrm_" prefix');
    }
    
    await queryRunner.release();
    
    console.log('\n=== Synchronization Complete ===\n');
    
  } catch (error: any) {
    console.error('\n✗ Error:', error.message);
    if (error.detail) {
      console.error('Details:', error.detail);
    }
    if (error.stack) {
      console.error('Stack:', error.stack);
    }
    process.exit(1);
  } finally {
    if (appDataSource.isInitialized) {
      await appDataSource.destroy();
      console.log('✓ Database connection closed');
    }
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  forceSyncTables();
}

export { forceSyncTables };

