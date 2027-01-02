-- Subscription cadence fix: default to 30 days (one bottle = 30 servings at 2 capsules/day).
-- Applies to existing deployments that were seeded with 90-day plans.

ALTER TABLE public.subscription_plans
  ALTER COLUMN interval_days SET DEFAULT 30;

UPDATE public.subscription_plans
  SET interval_days = 30,
      updated_at = now()
  WHERE interval_days = 90;

COMMENT ON COLUMN public.subscription_plans.interval_days IS
  'Days between subscription orders. Default 30 days for a 30-serving bottle at 2 capsules/day. Use 90 for a 3-bottle bundle.';
