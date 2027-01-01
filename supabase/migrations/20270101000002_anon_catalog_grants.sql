-- Grant the anon role read access to public catalog tables.
-- This lets the storefront fetch products without a user session.
-- No write access; orders/customers require authenticated or service_role.

GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON public.products TO anon;
GRANT SELECT ON public.product_variants TO anon;
GRANT SELECT ON public.supplier_products TO anon;
GRANT SELECT ON public.suppliers TO anon;
GRANT SELECT ON public.shops TO anon;
GRANT SELECT ON public.organizations TO anon;
