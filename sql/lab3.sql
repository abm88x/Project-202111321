-- Lab 3 - Create the tables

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

-- Insert sample data

INSERT INTO category (category_name) VALUES ('Computers'), ('Accessories'), ('Phones');

INSERT INTO product (name, description, price, stock, category_id) VALUES
('Dell Laptop', '15-inch business laptop', 3499, 10, 1),
('Wireless Mouse', 'Ergonomic wireless mouse', 129, 25, 2),
('Smartphone X', '128GB, dual SIM', 2499, 0, 3),
('HP Laptop', '14-inch laptop', 2999, 4, 1),
('Lenovo Laptop', '15-inch laptop', 2599, 8, 1),
('Tablet', '10-inch tablet', 1599, 7, 1),
('Gaming Monitor', '27-inch monitor', 1899, 0, 1),
('Desktop PC', 'Office desktop computer', 2799, 5, 1),
('Keyboard', 'Gaming keyboard', 199, 3, 2),
('USB-C Cable', '1 meter cable', 49, 20, 2),
('Headphones', 'Wireless headphones', 299, 6, 2),
('Webcam', 'HD webcam', 179, 10, 2),
('Power Bank', '10000mAh power bank', 99, 1, 2),
('Camera Device', 'Digital camera', 4499, 0, 2),
('iPhone 17', '256GB', 3999, 25, 3),
('iPhone 15', '128GB', 3299, 5, 3),
('Samsung Galaxy', '256GB', 2799, 12, 3),
('Google Pixel', '128GB', 2399, 2, 3),
('Xiaomi Phone', '128GB', 899, 15, 3),
('Huawei Phone', '256GB', 1299, 9, 3);

INSERT INTO customer (name, email) VALUES
('Ali Mohammed', 'ali@example.com'),
('Ahmed Saeed', 'ahmed@example.com');

INSERT INTO "order" (customer_id, status, total) VALUES
(1, 'Pending', 3628),
(2, 'Pending', 199);

INSERT INTO order_item (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 3499),
(1, 2, 1, 129),
(2, 9, 1, 199);

-- Practice queries

SELECT * FROM product;

SELECT name, price FROM product WHERE price < 1000;

SELECT category_id, COUNT(*) AS product_count FROM product GROUP BY category_id;

SELECT p.name, p.price, c.category_name
FROM product p
JOIN category c ON p.category_id = c.category_id
ORDER BY p.price DESC;

SELECT name FROM product WHERE stock = 0;
