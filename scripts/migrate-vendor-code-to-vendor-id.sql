-- ================================================
-- Migration: Replace vendor_code with vendor_id
-- Table: tcrm_person
-- Date: 2026-04-24
-- ================================================

-- Ensure uuid-ossp extension is available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Step 1: Drop the old vendor_code column
ALTER TABLE tcrm_person
  DROP COLUMN IF EXISTS vendor_code;

-- Step 2: Add the new vendor_id column as UUID (nullable)
ALTER TABLE tcrm_person
  ADD COLUMN IF NOT EXISTS vendor_id UUID NULL;

-- (Optional) Create an index for faster lookups by vendor_id
CREATE INDEX IF NOT EXISTS idx_tcrm_person_vendor_id ON tcrm_person (vendor_id);
