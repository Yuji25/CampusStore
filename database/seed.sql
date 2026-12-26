-- CampusStore — Assignment 7: Seed Original Campus Catalogue
-- Run in Supabase SQL Editor AFTER schema.sql has been executed.
-- Safe to run after manually inserting 1 category (e.g. 'Stationery') in Table Editor
-- because category inserts use ON CONFLICT (name) DO NOTHING.
-- Run the products INSERT only ONCE on an empty products table to avoid duplicate rows.

-- ---------------------------------------------------------------------------
-- 1. Seed 6 Original CampusStore Categories
-- ---------------------------------------------------------------------------
INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1774878488110-a1da46f5dc5b?auto=format&fit=crop&w=600&q=80'),
  ('Hostel Snacks', 'https://images.unsplash.com/photo-1788519036479-4745805551e2?auto=format&fit=crop&w=600&q=80'),
  ('Bottles & Flasks', 'https://images.unsplash.com/photo-1604404894987-d97fa80a84b4?auto=format&fit=crop&w=600&q=80'),
  ('Study Gear', 'https://picsum.photos/seed/campus-studygear/400/300'),
  ('Room Essentials', 'https://plus.unsplash.com/premium_photo-1679134541173-e55c8c919152?auto=format&fit=crop&w=600&q=80'),
  ('Coffee & Tea', 'https://images.unsplash.com/photo-1674459722194-65a6bac94354?auto=format&fit=crop&w=600&q=80')
ON CONFLICT (name) DO NOTHING;

-- Verify generated category IDs (never assume sequential IDs)
SELECT id, name, image FROM public.category ORDER BY id;

-- ---------------------------------------------------------------------------
-- 2. Seed 18 CampusStore Products (12 from A5 + 6 new)
-- Category counts: Stationery (4), Hostel Snacks (3), Bottles & Flasks (3),
--                  Study Gear (3), Room Essentials (3), Coffee & Tea (2)
-- Note: placehold.co /png URLs on the 6 new items are TEMPORARY raster
--       placeholders. Replace with verified product photos when available.
-- ---------------------------------------------------------------------------
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT v.name, c.id, v.quantity, v.price, v.image
FROM (VALUES
  -- Stationery (4 products)
  ('Stationery', 'Spiral A4 Ruled Notebook', '200 pages', 85, 'https://images.pexels.com/photos/8058548/pexels-photo-8058548.jpeg?auto=format&fit=crop&w=600&q=80'),
  ('Stationery', 'Smooth Gel Pens Pack', 'Pack of 5', 60, 'https://images.pexels.com/photos/6969328/pexels-photo-6969328.jpeg'),
  ('Stationery', 'Pastel Highlighters Set', 'Set of 4', 75, 'https://placehold.co/300x300/png?text=Highlighters'), -- temporary placeholder
  ('Stationery', 'Sticky Notes & Tabs Pack', '200 sheets', 45, 'https://placehold.co/300x300/png?text=Sticky+Notes'), -- temporary placeholder

  -- Hostel Snacks (3 products — odd count for grid testing)
  ('Hostel Snacks', 'Roasted Masala Makhana', '70 g pack', 55, 'https://images.unsplash.com/photo-1711963915993-5967d3e64310?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'),
  ('Hostel Snacks', 'Dark Chocolate Granola Bar', '40 g bar', 45, 'https://images.pexels.com/photos/6167332/pexels-photo-6167332.jpeg'),
  ('Hostel Snacks', 'Peri-Peri Roasted Peanuts', '100 g pack', 40, 'https://placehold.co/300x300/png?text=Peanuts'), -- temporary placeholder

  -- Bottles & Flasks (3 products — odd count for grid testing)
  ('Bottles & Flasks', 'Insulated Steel Water Bottle', '750 ml', 399, 'https://images.pexels.com/photos/12115341/pexels-photo-12115341.jpeg'),
  ('Bottles & Flasks', 'Leakproof Sports Sipper', '1 Litre', 249, 'https://images.pexels.com/photos/7690201/pexels-photo-7690201.jpeg'),
  ('Bottles & Flasks', 'Insulated Coffee Travel Mug', '350 ml', 349, 'https://placehold.co/300x300/png?text=Travel+Mug'), -- temporary placeholder

  -- Study Gear (3 products — odd count for grid testing)
  ('Study Gear', 'Foldable LED Desk Lamp', '1 unit', 549, 'https://images.unsplash.com/photo-1605984522226-1b840e9c1de2?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'),
  ('Study Gear', 'Aluminum Laptop Stand', '1 unit', 699, 'https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?q=80&w=1029&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'),
  ('Study Gear', 'Foldable Phone & Tablet Stand', '1 unit', 199, 'https://placehold.co/300x300/png?text=Phone+Stand'), -- temporary placeholder

  -- Room Essentials (3 products — odd count for grid testing)
  ('Room Essentials', '4-Socket Extension Board', '2 m cord', 349, 'https://plus.unsplash.com/premium_photo-1760531797870-fbd18197dd07?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'),
  ('Room Essentials', 'Microfiber Bath Towel', '140 x 70 cm', 299, 'https://images.unsplash.com/photo-1648735256048-841d8c931aa1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'),
  ('Room Essentials', 'Collapsible Laundry Basket', '45 L', 279, 'https://placehold.co/300x300/png?text=Laundry+Basket'), -- temporary placeholder

  -- Coffee & Tea (2 products — even count)
  ('Coffee & Tea', 'Classic Instant Coffee Jar', '50 g jar', 165, 'https://images.pexels.com/photos/7507580/pexels-photo-7507580.jpeg'),
  ('Coffee & Tea', 'Cardamom Chai Premix Sachets', '10 sachets', 120, 'https://images.pexels.com/photos/34956431/pexels-photo-34956431.jpeg')
) AS v(category_name, name, quantity, price, image)
JOIN public.category AS c ON c.name = v.category_name;

-- ---------------------------------------------------------------------------
-- 3. Verify Seed Counts (Expected: 6 categories, 18 products)
-- ---------------------------------------------------------------------------
SELECT COUNT(*) AS total_categories FROM public.category;
SELECT COUNT(*) AS total_products FROM public.products;
