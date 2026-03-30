-- ===============================================
-- Script para eliminar tablas antiguas (sin prefijo 't')
-- ===============================================
-- Este script elimina las tablas antiguas para que TypeORM pueda recrearlas
-- con los nuevos nombres que incluyen el prefijo 't'

-- Eliminar tablas antiguas (sin prefijo 't')
DROP TABLE IF EXISTS channel_communication CASCADE;
DROP TABLE IF EXISTS person CASCADE;
DROP TABLE IF EXISTS identification CASCADE;
DROP TABLE IF EXISTS person_digital_content CASCADE;
DROP TABLE IF EXISTS contact CASCADE;
DROP TABLE IF EXISTS work_experience CASCADE;
DROP TABLE IF EXISTS economic_activity CASCADE;
DROP TABLE IF EXISTS payment_method CASCADE;
DROP TABLE IF EXISTS organization CASCADE;
DROP TABLE IF EXISTS product_service CASCADE;
DROP TABLE IF EXISTS organization_product_service CASCADE;
DROP TABLE IF EXISTS product_service_speciality CASCADE;
DROP TABLE IF EXISTS member CASCADE;
DROP TABLE IF EXISTS schedule CASCADE;
DROP TABLE IF EXISTS economic_activity_product CASCADE;

-- Nota: Las nuevas tablas con prefijo 't' serán creadas automáticamente
-- por TypeORM cuando se ejecute la aplicación con synchronize: true










