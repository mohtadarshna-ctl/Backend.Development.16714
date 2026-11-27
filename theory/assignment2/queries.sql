-- ============================================================
-- Assignment 2 — PostgreSQL as SQL + NoSQL: Working with JSONB
-- Course: CSFS3008P Backend Development
-- ============================================================

-- ===== Part B: Hands-On Exercise — Product Catalog =====

-- Task 1 — Schema
CREATE TABLE products (
    id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name       VARCHAR(100)   NOT NULL,
    category   VARCHAR(50)    NOT NULL,
    price      NUMERIC(10,2)  NOT NULL,
    attributes JSONB
);

-- Task 2 — Insert 5 products across 3+ categories
INSERT INTO products (name, category, price, attributes) VALUES
  ('Clean Code',         'book',      499.00,  '{"author": "Robert C. Martin", "pages": 464, "language": "English"}'),
  ('JavaScript: Good Parts','book',   399.00,  '{"author": "Douglas Crockford", "pages": 172, "language": "English"}'),
  ('MacBook Pro 14',     'laptop',   149999.00,'{"ram_gb": 16, "cpu": "M3 Pro", "storage_gb": 512, "display_inch": 14.2}'),
  ('Dell XPS 15',        'laptop',    89999.00, '{"ram_gb": 32, "cpu": "Intel i7-13700H", "storage_gb": 1024, "display_inch": 15.6}'),
  ('Wireless Mouse',     'accessory', 1299.00, '{"color": "Black", "wireless": true, "dpi": 1600, "battery": "AA"}');

-- Verify inserts
SELECT * FROM products;

-- ===== Task 3 — Query by category-specific attribute =====

-- Books: by specific author
SELECT name, attributes->>'author' AS author, (attributes->>'pages')::int AS pages
FROM products
WHERE category = 'book'
  AND attributes->>'author' LIKE '%Martin%';

-- Laptops: with at least 16GB RAM (operator ->> returns text, cast to int)
SELECT name, attributes->>'cpu' AS cpu, (attributes->>'ram_gb')::int AS ram_gb
FROM products
WHERE category = 'laptop'
  AND (attributes->>'ram_gb')::int >= 16;

-- Accessories: wireless only
SELECT name, attributes->>'color' AS color, (attributes->>'dpi')::int AS dpi
FROM products
WHERE category = 'accessory'
  AND (attributes->>'wireless')::boolean = true;

-- ===== Task 4 — Containment Query (@>) =====
-- @> checks if left JSONB contains right JSONB
SELECT name FROM products WHERE attributes @> '{"wireless": true}';
SELECT name FROM products WHERE attributes @> '{"language": "English"}';

-- ? operator — key existence check
SELECT name FROM products WHERE attributes ? 'ram_gb';
SELECT name FROM products WHERE attributes ? 'author';

-- ===== Operator Reference =====
-- ->  returns JSONB value:    attributes->'ram_gb'       returns  16
-- ->> returns TEXT value:     attributes->>'ram_gb'      returns '16'
-- @>  containment:            attributes @> '{"wireless":true}'
-- ?   key exists:             attributes ? 'author'

-- ===== Task 5 — Update JSONB without ALTER TABLE =====
-- || merges JSONB objects (upserts keys)
UPDATE products
SET attributes = attributes || '{"discount_pct": 10}'
WHERE name = 'Wireless Mouse';

-- Verify update
SELECT name, attributes FROM products WHERE name = 'Wireless Mouse';

-- ===== Task 6 — GIN Index + EXPLAIN ANALYZE =====

-- Without index (run EXPLAIN ANALYZE to see sequential scan)
EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';

-- Create GIN index
CREATE INDEX idx_products_attributes ON products USING GIN (attributes);

-- With GIN index (now uses Bitmap Index Scan)
EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';

-- Note: GIN speeds up @>, ?, ?|, ?& operators
-- GIN does NOT help with: ORDER BY, LIKE on extracted text, arithmetic comparisons

-- ===== Additional JSONB Operations =====

-- Extract nested value
SELECT name, attributes->'author' AS author_json FROM products WHERE category='book';

-- Remove a key with - operator
UPDATE products SET attributes = attributes - 'discount_pct' WHERE name='Wireless Mouse';

-- Check type of a JSON value
SELECT name, jsonb_typeof(attributes->'ram_gb') FROM products WHERE category='laptop';

-- Pretty print
SELECT name, jsonb_pretty(attributes) FROM products LIMIT 2;

-- Aggregate all attributes
SELECT jsonb_agg(attributes) FROM products WHERE category='book';

-- ===== Cleanup (optional) =====
-- DROP TABLE products;
-- DROP INDEX idx_products_attributes;
