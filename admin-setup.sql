-- MANDEM STORE ADMIN SECURITY
ALTER TABLE public.mandem_store_products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "MANDEM admin manage products" ON public.mandem_store_products;
DROP POLICY IF EXISTS "MANDEM admin restriction" ON public.mandem_store_products;

CREATE POLICY "MANDEM admin manage products"
ON public.mandem_store_products
FOR ALL TO authenticated
USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com')
WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com');

CREATE POLICY "MANDEM admin restriction"
ON public.mandem_store_products
AS RESTRICTIVE
FOR ALL TO authenticated
USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com')
WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com');

-- Kreye oswa mete bucket foto pwodwi yo piblik pou kliyan ka wè foto yo
INSERT INTO storage.buckets (id, name, public)
VALUES ('mandem-products', 'mandem-products', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "MANDEM admin upload product photos" ON storage.objects;
DROP POLICY IF EXISTS "MANDEM admin update product photos" ON storage.objects;
DROP POLICY IF EXISTS "MANDEM admin delete product photos" ON storage.objects;
DROP POLICY IF EXISTS "MANDEM product bucket restriction" ON storage.objects;

CREATE POLICY "MANDEM admin upload product photos"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'mandem-products'
  AND lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
);

CREATE POLICY "MANDEM admin update product photos"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'mandem-products'
  AND lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
)
WITH CHECK (
  bucket_id = 'mandem-products'
  AND lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
);

CREATE POLICY "MANDEM admin delete product photos"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'mandem-products'
  AND lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
);

CREATE POLICY "MANDEM product bucket restriction"
ON storage.objects AS RESTRICTIVE
FOR ALL TO authenticated
USING (
  bucket_id <> 'mandem-products'
  OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
)
WITH CHECK (
  bucket_id <> 'mandem-products'
  OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'ryandefende01051999@gmail.com'
);
