import { config } from "dotenv";
import { resolve } from "path";
import { existsSync } from "fs";

// Determinar el entorno (development, production, o por defecto)
const env = process.env.NODE_ENV || "development";
const shouldOverrideEnv = env === "development";

// Cargar variables de entorno según el entorno
// Intenta cargar .env.{env} primero, luego .env como fallback
const envFile = resolve(process.cwd(), `.env.${env}`);
const defaultEnvFile = resolve(process.cwd(), ".env");

// Cargar archivo de entorno específico si existe
if (existsSync(envFile)) {
  config({ path: envFile, override: shouldOverrideEnv });
  console.log(`✓ Loaded environment from .env.${env}`);
} else if (existsSync(defaultEnvFile)) {
  // Si no existe el archivo específico, usar .env como fallback
  config({ path: defaultEnvFile, override: shouldOverrideEnv });
  console.log(`✓ Loaded environment from .env (fallback)`);
} else {
  console.warn(`⚠ No .env file found. Using system environment variables.`);
}

if (env === "development") {
  console.log(
    `ℹ Effective env: NODE_ENV=${process.env.NODE_ENV} APP_INTERNAL_PORT=${process.env.APP_INTERNAL_PORT} API_PREFIX=${process.env.API_PREFIX} DB_HOST=${process.env.DB_HOST} DB_PORT=${process.env.DB_PORT}`,
  );
}
