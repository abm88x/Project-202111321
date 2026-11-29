-- Lab 3 - E-Commerce Database Design with Supabase
-- Ali Mohammed - 202111321

-- =========================================
-- PART C - Create the tables
-- =========================================

CREATE TABLE category (
  category_id SERIAL PRIMARY KEY,
  category_name TEXT NOT NULL
);

CREATE TABLE product (
  product_id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category_id INTEGER REFERENCES category(category_id)
);

CREATE TABLE customer (
  customer_id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE "order" (
  order_id SERIAL PRIMARY KEY,
  customer_id INTEGER REFERENCES customer(customer_id),
  order_date TIMESTAMP DEFAULT now(),
  status TEXT DEFAULT 'Pending',
  total NUMERIC(10,2) NOT NULL DEFAULT 0
);

CREATE TABLE order_item (
  order_item_id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES "order"(order_id),
  product_id INTEGER REFERENCES product(product_id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price NUMERIC(10,2) NOT NULL
);

-- =========================================
-- PART D - Insert sample data
-- (parents first: category -> product -> customer -> order -> order_item)
-- =========================================

INSERT INTO category (category_name) VALUES
('Computers'),    -- 1
('Accessories'),  -- 2
('Phones');       -- 3

INSERT INTO product (name, description, price, stock, category_id) VALUES
('Dell Laptop',        '15-inch business laptop',          3499, 10, 1),
('HP Laptop',          '14-inch laptop, 16GB RAM',          2999,  4, 1),
('Lenovo Laptop',      '15.6-inch laptop, 512GB SSD',       2599,  8, 1),
('MacBook Air',        '13-inch, M-series chip',            4299,  3, 1),
('Gaming Laptop',      '17-inch, RTX graphics',             5999,  0, 1),
('Desktop PC',         'Tower PC, Core i7',                 3899,  5, 1),
('Monitor 27 inch',    '27-inch IPS monitor',                899, 12, 1),
('Wireless Mouse',     'Ergonomic wireless mouse',           129, 25, 2),
('Gaming Mouse',       'RGB gaming mouse',                   199, 15, 2),
('Keyboard',           'Mechanical keyboard',                249, 20, 2),
('Headphones',         'Noise cancelling headphones',        599,  9, 2),
('USB-C Hub',          '7-in-1 USB-C hub',                   149,  0, 2),
('Power Bank',         '20000mAh power bank',                159, 30, 2),
('Webcam',             '1080p HD webcam',                    229,  6, 2),
('iPhone 17',          '256GB, dual SIM',                   3999,  7, 3),
('Samsung Galaxy S25', '256GB, dual SIM',                   3499, 11, 3),
('Google Pixel 9',     '128GB',                             2899,  0, 3),
('Xiaomi Redmi Note',  '128GB, dual SIM',                    899, 18, 3),
('Huawei Nova',        '256GB',                             1299,  5, 3),
('Smartphone X',       '128GB, dual SIM',                   2499,  0, 3);

INSERT INTO customer (name, email) VALUES
('Ali Mohammed', 'ali.test@example.com'),
('Sara Ahmed',   'sara.test@example.com'),
('Omar Khalid',  'omar.test@example.com');

INSERT INTO "order" (customer_id, status, total) VALUES
(1, 'Paid',    3628),
(2, 'Pending',  378),
(3, 'Shipped', 3999);

INSERT INTO order_item (order_id, product_id, quantity, price) VALUES
(1, 1,  1, 3499),
(1, 8,  1,  129),
(2, 10, 1,  249),
(2, 8,  1,  129),
(3, 15, 1, 3999);

-- =========================================
-- Step 7 - Practice queries (run one at a time)
-- =========================================

-- 1) All products
SELECT * FROM product;

-- 2) Filtering: products cheaper than 1000
SELECT name, price FROM product WHERE price < 1000;

-- 3) Grouping: number of products in each category
SELECT category_id, COUNT(*) AS product_count FROM product GROUP BY category_id;

-- 4) JOIN + sorting: products with their category name, most expensive first
SELECT p.name, p.price, c.category_name
FROM product p
JOIN category c ON p.category_id = c.category_id
ORDER BY p.price DESC;

-- 5) Out of stock products
SELECT name FROM product WHERE stock = 0;
