-- Grant the service_role everything it needs to run the store.
-- The service role is used only by server-side code (admin provider config,
-- checkout, order creation, webhook handling). It never reaches a browser.
--
-- Without this, PostgREST answers 42501 "permission denied for table products"
-- even with a valid service_role JWT, because Supabase's roles get no default
-- table grants in a plain Postgres init.

GRANT USAGE ON SCHEMA public TO service_role;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO service_role;

-- Tables created by later migrations inherit the same grants.
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO service_role;

-- The admin UI also needs the authenticated role to read its own rows later;
-- today only server-side code touches provider configs, so no client grant.
