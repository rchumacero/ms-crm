#!/bin/bash

# ===============================================
# Script para resetear la base de datos
# Elimina las tablas antiguas y permite que TypeORM las recree
# ===============================================

set -e

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}===============================================${NC}"
echo -e "${BLUE}Reset Database Script${NC}"
echo -e "${BLUE}===============================================${NC}"
echo ""

# Cargar variables de entorno
if [ -f .env.development ]; then
  source .env.development
  echo -e "${GREEN}✓ Loaded .env.development${NC}"
elif [ -f .env ]; then
  source .env
  echo -e "${GREEN}✓ Loaded .env${NC}"
else
  echo -e "${YELLOW}⚠ No .env file found. Using defaults.${NC}"
fi

# Variables de conexión
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_USERNAME=${DB_USERNAME:-kp_crm_user}
DB_NAME=${DB_NAME:-kp_crm_db}

echo ""
echo -e "${BLUE}Database Configuration:${NC}"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo "  User: $DB_USERNAME"
echo "  Database: $DB_NAME"
echo ""

# Confirmar acción
read -p "This will DROP all old tables. Continue? (y/N): " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
  echo -e "${YELLOW}Operation cancelled.${NC}"
  exit 1
fi

echo ""
echo -e "${YELLOW}Dropping old tables...${NC}"

# Ejecutar script SQL
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USERNAME -d $DB_NAME -f scripts/drop-old-tables.sql

if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ Old tables dropped successfully${NC}"
  echo ""
  echo -e "${GREEN}Next steps:${NC}"
  echo "  1. Start the application: npm run dev"
  echo "  2. TypeORM will automatically create the new tables with 't' prefix"
else
  echo -e "${RED}✗ Error dropping tables${NC}"
  exit 1
fi










