CREATE DATABASE IF NOT EXISTS indexing_demo;

USE indexing_demo;

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    order_date DATE NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL
);

-- добавляет первый миллион записей в таблицу orders
INSERT INTO orders (
    customer_id,
    order_date,
    total_amount,
    status
)
WITH digits AS (
    SELECT 0 AS d
    UNION ALL SELECT 1
    UNION ALL SELECT 2
    UNION ALL SELECT 3
    UNION ALL SELECT 4
    UNION ALL SELECT 5
    UNION ALL SELECT 6
    UNION ALL SELECT 7
    UNION ALL SELECT 8
    UNION ALL SELECT 9
),
numbers AS (
    SELECT
        a.d +
        b.d * 10 +
        c.d * 100 +
        d.d * 1000 +
        e.d * 10000 +
        f.d * 100000 AS n
    FROM digits a
    CROSS JOIN digits b
    CROSS JOIN digits c
    CROSS JOIN digits d
    CROSS JOIN digits e
    CROSS JOIN digits f
)
SELECT
    MOD(n, 10000) + 1,
    DATE_ADD('2023-01-01', INTERVAL (n DIV 1000) DAY),
    ROUND(10 + RAND() * 990, 2),
    ELT(
        MOD(n DIV 10000, 4) + 1,
        'pending',
        'paid',
        'shipped',
        'cancelled'
    )
FROM numbers
ORDER BY n;

-- добавляет еще 1 миллион записей в таблицу orders
INSERT INTO orders (
    customer_id,
    order_date,
    total_amount,
    status
)
SELECT
    customer_id,
    order_date,
    ROUND(10 + RAND() * 990, 2),
    status
FROM orders
WHERE id BETWEEN 1 AND 1000000;

SELECT COUNT(*) FROM orders;

SELECT * FROM orders;

SELECT * FROM orders LIMIT 10;

SELECT * FROM orders WHERE customer_id = 5432;

EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 5432;
/*
-> Filter: (orders.customer_id = 5432)  (cost=982874 rows=976300) (actual time=2.87..4371 rows=1000 loops=1)
     -> Table scan on orders  (cost=982874 rows=9.76e+6) (actual time=0.386..3803 rows=10e+6 loops=1)
 */
 
CREATE INDEX idx_orders_customer_id ON orders (customer_id);

EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 5432;

/*
-> Index lookup on orders using idx_orders_customer_id (customer_id=5432)  (cost=350 rows=1000) 
(actual time=0.432..4.08 rows=1000 loops=1)
*/ 

 SELECT COUNT(*) FROM orders WHERE customer_id = 5432;
 
SELECT * FROM orders WHERE id = 1000000;

CREATE TABLE customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
   email VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
   amount DECIMAL(10, 2) NOT NULL,
   
   FOREIGN KEY (order_id) REFERENCES orders(id)
);

SHOW INDEX FROM orders;
SHOW INDEX FROM customers;
SHOW INDEX FROM payments;

/*
1. Какое соотношение запросов на изменение в это таблице и запросов на получние данных? 
	Если 1 к 10 или больше - можно делать индекс
2. Как часто по этому полю или полям делается поиск?
*/

EXPLAIN ANALYZE SELECT * FROM orders WHERE order_date = '1014-06-15';

CREATE INDEX idx_orders_order_date ON orders (order_date);

EXPLAIN ANALYZE SELECT * FROM orders WHERE status = 'paid';

CREATE INDEX idx_orders_status ON orders (status);

DROP INDEX idx_orders_status ON orders;

EXPLAIN ANALYZE SELECT * FROM orders 
WHERE customer_id = 5432 AND order_date BETWEEN '2024-01-01' AND '2024-01-31';

/*
-> Filter: (orders.order_date between '2024-01-01' and '2024-01-31')  (cost=256 rows=60) (actual time=0.545..5.28 rows=40 loops=1)
     -> Index lookup on orders using idx_orders_customer_id (customer_id=5432)  (cost=256 rows=1000) (actual time=0.516..4.8...
*/

CREATE INDEX idx_orders_customer_id_order_date ON orders (customer_id, order_date);

EXPLAIN ANALYZE SELECT * FROM orders 
WHERE customer_id = 5432 AND order_date BETWEEN '2024-01-01' AND '2024-01-31';

/*
-> Index range scan on orders using idx_orders_customer_id_order_date over 
	(customer_id = 5432 AND '2024-01-01' <= order_date <= '2024-01-31'), 
    with index condition: ((orders.customer_id = 5432) and (orders.order_date between '2024-01-01' and '2024-01-31...
*/

EXPLAIN ANALYZE SELECT * FROM orders 
WHERE customer_id = 5432;

EXPLAIN ANALYZE SELECT * FROM orders WHERE order_date BETWEEN '2024-01-01' AND '2024-01-31';

EXPLAIN ANALYZE SELECT * FROM orders WHERE DATE_FORMAT(order_date, '%Y-%d-%m') = '2024-15-06';
/*
-> Filter: (date_format(orders.order_date,'%Y-%d-%m') = '2024-15-06')  (cost=982874 rows=9.76e+6) (actual time=333..6555 rows=10000 loops=1)
     -> Table scan on orders  (cost=982874 rows=9.76e+6) (actual time=0.378..3989 rows=10e+6 loops=1)
*/

EXPLAIN ANALYZE SELECT * FROM orders WHERE order_date = '2024-06-15';

CREATE FUNCTION calculate_sale_price(list_price DECIMAL(10, 4))
RETURNS DECIMAL(10,2)
DETERMINISTIC
RETURN ROUND(list_price * 0.80, 2);

DROP FUNCTION calculate_sale_price;

SELECT id, product_name, list_price,
calculate_sale_price(list_price) AS sale_price 
FROM products;

SELECT id, product_name
FROM products
WHERE calculate_sale_price(list_price) <= 20;

SELECT AVG(calculate_sale_price(list_price)) AS avg_sale_price
FROM products;

CREATE FUNCTION calculate_discount_price(list_price DECIMAL(10, 4), discount_percent DECIMAL(5, 2))
RETURNS DECIMAL(10,2)
DETERMINISTIC
RETURN ROUND(list_price * (1 - discount_percent / 100), 2);

SELECT id, product_name, list_price,
calculate_discount_price(list_price, 10) AS sale_price 
FROM products;

DELIMITER $$

CREATE FUNCTION get_price_category(list_price DECIMAL(10, 4))
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
	IF list_price < 30 THEN
		RETURN 'budget';
	ELSEIF list_price <= 50 THEN
		RETURN 'standard';
	ELSE 
		RETURN 'premium';
	END IF;
END $$

DELIMITER ;

DELIMITER $$
SELECT id, product_name, list_price,
get_price_category(list_price) AS price_category
FROM products;