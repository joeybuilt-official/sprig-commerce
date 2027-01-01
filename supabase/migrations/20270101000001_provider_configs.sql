-- Sprig Commerce — provider configuration (organization-level).
-- Per-org keys now; per-shop override can be added later with shop_id + fallback logic.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'provider_type') THEN
    CREATE TYPE provider_type AS ENUM ('stripe', 'resend', 'easypost', 'smtp');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'provider_environment') THEN
    CREATE TYPE provider_environment AS ENUM ('test', 'live');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.organization_provider_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  provider provider_type NOT NULL,
  environment provider_environment DEFAULT 'test' NOT NULL,
  label TEXT NOT NULL DEFAULT 'default',
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(organization_id, provider, environment, label)
);

COMMENT ON TABLE public.organization_provider_configs IS
  'Organization-level credentials and settings for Stripe, Resend, EasyPost, etc. One row per (org, provider, env, label). Server-side code reads the active config and never exposes secrets to the client.';

COMMENT ON COLUMN public.organization_provider_configs.config IS
  'Provider-specific JSON. Examples:
   stripe test: {"secret_key":"sk_test_...","publishable_key":"pk_test_...","webhook_secret":"whsec_..."}
   resend:      {"api_key":"re_...","from_email":"hello@navabloom.com","from_name":"Nava Bloom"}
   easypost:    {"api_key":"EZ..."}
   smtp:        {"host":"smtp.example.com","port":587,"user":"...","pass":"..."}';

CREATE INDEX IF NOT EXISTS idx_org_provider_configs_lookup
  ON public.organization_provider_configs(organization_id, provider, environment, is_active);

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_organization_provider_configs_updated_at') THEN
    RETURN;
  END IF;
  CREATE TRIGGER trg_organization_provider_configs_updated_at
    BEFORE UPDATE ON public.organization_provider_configs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
END $$;

ALTER TABLE public.organization_provider_configs ENABLE ROW LEVEL SECURITY;

CREATE POLICY organization_provider_configs_org_read
  ON public.organization_provider_configs
  FOR SELECT
  TO authenticated
  USING (
    organization_id IN (
      SELECT id FROM public.organizations
      WHERE owner_user_id = auth.uid()
    )
  );

INSERT INTO public.organization_provider_configs (organization_id, provider, environment, label, config, is_active)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'stripe',
  'test',
  'default',
  '{"secret_key":"sk_test_...","publishable_key":"pk_test_...","webhook_secret":"whsec_..."}'::jsonb,
  false
)
ON CONFLICT (organization_id, provider, environment, label) DO NOTHING;

INSERT INTO public.organization_provider_configs (organization_id, provider, environment, label, config, is_active)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'resend',
  'test',
  'default',
  '{"api_key":"re_...","from_email":"hello@navabloom.com","from_name":"Nava Bloom"}'::jsonb,
  false
)
ON CONFLICT (organization_id, provider, environment, label) DO NOTHING;
