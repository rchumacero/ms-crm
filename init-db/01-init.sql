-- ===============================================
-- KP-MS-CRM Database Initialization Script
-- ===============================================

-- Create database if it doesn't exist (handled by Docker)
-- CREATE DATABASE IF NOT EXISTS kp_crm_db;

-- Connect to the database
\c kp_crm_db;

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create schemas for better organization
CREATE SCHEMA IF NOT EXISTS crm;
CREATE SCHEMA IF NOT EXISTS audit;

-- Set default search path
ALTER DATABASE kp_crm_db SET search_path TO crm, public;

-- Create audit function for tracking changes
CREATE OR REPLACE FUNCTION audit.audit_trigger_function()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.created_at = CURRENT_TIMESTAMP;
        NEW.updated_at = CURRENT_TIMESTAMP;
        RETURN NEW;
    ELSIF TG_OP = 'UPDATE' THEN
        NEW.updated_at = CURRENT_TIMESTAMP;
        RETURN NEW;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA crm TO kp_crm_user;
GRANT USAGE ON SCHEMA audit TO kp_crm_user;
GRANT CREATE ON SCHEMA crm TO kp_crm_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA crm TO kp_crm_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA crm TO kp_crm_user;

-- Set default privileges for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA crm GRANT ALL ON TABLES TO kp_crm_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA crm GRANT ALL ON SEQUENCES TO kp_crm_user;

-- Create indexes for better performance (will be created by TypeORM, but good to have as backup)
-- These will be created automatically by TypeORM synchronize, but keeping for reference

-- Log initialization completion
INSERT INTO audit.initialization_log (message, created_at) 
VALUES ('Database initialized successfully', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- Create the audit log table if it doesn't exist
CREATE TABLE IF NOT EXISTS audit.initialization_log (
    id SERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);





