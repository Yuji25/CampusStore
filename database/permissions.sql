-- CampusStore — Assignment 8: Read-Only Data API Grants & RLS Policies
-- Run in Supabase SQL Editor AFTER schema.sql and seed.sql.
-- Tip: Inspect existing policies (query at the bottom) first so you do not create duplicates.

-- ---------------------------------------------------------------------------
-- 1. Restrict Table Privileges to Read-Only (SELECT) for Client Roles
-- ---------------------------------------------------------------------------
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2. Keep Row Level Security (RLS) Enabled
-- ---------------------------------------------------------------------------
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- 3. Create SELECT-Only Policies (No INSERT/UPDATE/DELETE policies)
-- ---------------------------------------------------------------------------
-- Run once (if a policy with the same name already exists, drop or alter it
-- instead of creating duplicate permissive policies).
CREATE POLICY "Anyone can read categories"
ON public.category
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can read available products"
ON public.products
FOR SELECT
TO anon, authenticated
USING (is_available = true);

-- ---------------------------------------------------------------------------
-- 4. Verify RLS Status, Active Policies & Privilege Matrix
-- ---------------------------------------------------------------------------
-- Expected: rowsecurity = true for both tables
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- Expected: 1 SELECT policy on category, 1 SELECT policy on products
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- Expected: can_read = true, can_insert/can_update/can_delete = false for both roles
SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name);
