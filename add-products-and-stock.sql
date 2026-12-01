-- MANDEM STORE catalog update
-- Run this in Supabase SQL Editor after deploying the public/products image files.
-- This sets every current product's quantity to 12, restores the planned sneaker rows,
-- and adds 12 individual snapback cap products at HTG 1,500 each.

-- Every existing product gets the requested quantity.
UPDATE public.mandem_store_products
SET stock = 12;

-- Restore/update the 12 planned sneaker models without overwriting existing photo URLs.
UPDATE public.mandem_store_products
SET price = 1000, stock = 12, is_active = true
WHERE name IN (
  'Jordan 4 Military Black', 'Jordan 4 Bred', 'Jordan 4 Military Blue', 'Jordan 4 White Oreo',
  'Jordan 1 Chicago', 'Jordan 1 Royal', 'Jordan 1 Bred', 'Jordan 1 Shadow',
  'Air Force 1 Triple White', 'Air Force 1 Triple Black', 'Air Force 1 White/Black', 'Air Force 1 White/Red'
);

INSERT INTO public.mandem_store_products (name, category, price, image_url, description, stock, is_active)
SELECT v.name, 'Sneakers', 1000, NULL, v.description, 12, true
FROM (VALUES
  ('Jordan 4 Military Black', 'Air Jordan 4 Retro Military Black.'),
  ('Jordan 4 Bred', 'Air Jordan 4 Retro Bred.'),
  ('Jordan 4 Military Blue', 'Air Jordan 4 Retro Military Blue.'),
  ('Jordan 4 White Oreo', 'Air Jordan 4 Retro White Oreo.'),
  ('Jordan 1 Chicago', 'Air Jordan 1 Retro Chicago.'),
  ('Jordan 1 Royal', 'Air Jordan 1 Retro Royal.'),
  ('Jordan 1 Bred', 'Air Jordan 1 Retro Bred.'),
  ('Jordan 1 Shadow', 'Air Jordan 1 Retro Shadow.'),
  ('Air Force 1 Triple White', 'Nike Air Force 1 Triple White.'),
  ('Air Force 1 Triple Black', 'Nike Air Force 1 Triple Black.'),
  ('Air Force 1 White/Black', 'Nike Air Force 1 White and Black.'),
  ('Air Force 1 White/Red', 'Nike Air Force 1 White and Red.')
) AS v(name, description)
WHERE NOT EXISTS (
  SELECT 1 FROM public.mandem_store_products p WHERE lower(p.name) = lower(v.name)
);

-- Update the original sky-blue Yankees cap if it already exists.
UPDATE public.mandem_store_products
SET category = 'Caps', price = 1500, stock = 12, is_active = true,
    description = 'Sky-blue adjustable snapback cap.',
    image_url = 'https://mandem-store-website.vercel.app/products/yankees-sky-blue.jpg'
WHERE lower(name) = lower('NEW ERA Yankees Cap');

-- Add the original cap if it is not in the table yet.
INSERT INTO public.mandem_store_products (name, category, price, image_url, description, stock, is_active)
SELECT 'NEW ERA Yankees Cap', 'Caps', 1500,
       'https://mandem-store-website.vercel.app/products/yankees-sky-blue.jpg',
       'Sky-blue adjustable snapback cap.', 12, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.mandem_store_products WHERE lower(name) = lower('NEW ERA Yankees Cap')
);

-- Add 12 separate cap cards. Images are individual files in public/products/.
INSERT INTO public.mandem_store_products (name, category, price, image_url, description, stock, is_active)
SELECT v.name, 'Caps', 1500,
       'https://mandem-store-website.vercel.app/products/' || v.image_file,
       'Adjustable snapback cap with plastic rear closure.', 12, true
FROM (VALUES
  ('Snapback Letter P - Black', 'snapback-p-black.jpg'),
  ('Snapback LA Style - Navy', 'snapback-la-navy.jpg'),
  ('Snapback Letter B - Blue', 'snapback-b-blue.jpg'),
  ('Snapback Letter P - Red', 'snapback-p-red.jpg'),
  ('Snapback Shield - Gray', 'snapback-shield-gray.jpg'),
  ('Snapback Sox Style - White', 'snapback-sox-white.jpg'),
  ('Snapback Letter A - Green', 'snapback-a-green.jpg'),
  ('Snapback Letter L - Purple', 'snapback-l-purple.jpg'),
  ('Snapback Bull Design - Black/Red', 'snapback-bulls-black-red.jpg'),
  ('Snapback NY Style - Burgundy', 'snapback-ny-burgundy.jpg'),
  ('Snapback Star Design - Teal', 'snapback-star-teal.jpg'),
  ('Snapback Letter B - Black/Red', 'snapback-b-black-red.jpg')
) AS v(name, image_file)
WHERE NOT EXISTS (
  SELECT 1 FROM public.mandem_store_products p WHERE lower(p.name) = lower(v.name)
);

-- Ensure all cap products in this catalog have the agreed price and quantity.
UPDATE public.mandem_store_products
SET price = 1500, stock = 12, is_active = true
WHERE category = 'Caps';

-- Check the final catalog counts and quantities.
SELECT category, count(*) AS products, min(stock) AS min_stock, max(stock) AS max_stock
FROM public.mandem_store_products
WHERE is_active = true
GROUP BY category
ORDER BY category;
