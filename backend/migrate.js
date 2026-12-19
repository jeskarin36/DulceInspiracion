import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Client } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigration() {
  if (!process.env.DATABASE_URL) {
    console.error('❌ Error: DATABASE_URL no está definida en el archivo .env');
    process.exit(1);
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  try {
    console.log('🔄 Conectando a Neon para aplicar migraciones...');
    await client.connect();

    const migrationsDir = path.join(__dirname, 'migrations');

    if (!fs.existsSync(migrationsDir)) {
      throw new Error(`No se encontró la carpeta de migraciones en: ${migrationsDir}`);
    }

    // Leer todos los archivos de la carpeta y ordenarlos alfabéticamente
    const files = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('⚠️ No se encontraron archivos de migración.');
      return;
    }

    for (const file of files) {
      const migrationPath = path.join(migrationsDir, file);
      console.log(`🚀 Ejecutando migración: ${file}...`);
      
      const sql = fs.readFileSync(migrationPath, 'utf8');
      await client.query(sql);
      console.log(`✅ ${file} aplicado con éxito.`);
    }

    console.log('✨ ¡Todas las migraciones se completaron con éxito en Neon!');

  } catch (error) {
    console.error('❌ Error ejecutando la migración:', error.message);
  } finally {
    await client.end();
    process.exit();
  }
}

runMigration();