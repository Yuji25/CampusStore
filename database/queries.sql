-- CampusStore — Assignment 7: SQL Query Exercises
-- Run queries individually in Supabase SQL Editor after seeding the database.

-- 1. List all categories and all products
SELECT id, name, image, created_at
FROM public.category
ORDER BY id;

SELECT id, name, category_id, quantity, price, image, stock, is_available
FROM public.products
ORDER BY id;

-- 2. List products belonging to one selected category ('Hostel Snacks')
SELECT id, name, quantity, price
FROM public.products
WHERE category_id = (
  SELECT id FROM public.category WHERE name = 'Hostel Snacks'
)
ORDER BY id;

-- 3. Find products by a case-insensitive partial name ('pen')
SELECT id, name, quantity, price
FROM public.products
WHERE name ILIKE '%pen%';

-- 4a. List products priced below ₹100
SELECT id, name, quantity, price
FROM public.products
WHERE price < 100
ORDER BY price ASC;

-- 4b. Sort all products by ascending price
SELECT id, name, quantity, price
FROM public.products
ORDER BY price ASC;

-- 5. Join products to their category names
SELECT p.id, p.name AS product_name, p.quantity, p.price, c.name AS category_name
FROM public.products AS p
JOIN public.category AS c ON p.category_id = c.id
ORDER BY c.name, p.price ASC;

-- 6. Count products per category (LEFT JOIN keeps categories with 0 products)
SELECT c.id, c.name AS category_name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 7. Targeted UPDATE of one product's image URL and verify the updated row
-- (Always use a specific WHERE clause to avoid updating unintended rows.)
UPDATE public.products
SET image = 'https://placehold.co/400x400/png?text=Pastel+Highlighters'
WHERE name = 'Pastel Highlighters Set'
RETURNING id, name, image;

-- Verify only that row changed
SELECT id, name, image
FROM public.products
WHERE name = 'Pastel Highlighters Set';
