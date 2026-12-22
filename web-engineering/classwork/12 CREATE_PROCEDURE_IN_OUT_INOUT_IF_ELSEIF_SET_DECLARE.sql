USE northwind;

/*
Функция:
1. Возвращает одно значение.
2. Всегда используется только в запросе, а не самостоятельно.
3. Не может вернуть несколько значений или целую таблицу.
4. Не может ничего изменить в базе данных.

Хранимая процедура:
1. Вызвается отдельно, как отдельный запрос.
2. Может вернуть несколько значений, может вернуть целую таблицу.
3. Может менять базу данных.
*/

SELECT id, product_name, unit_in_stock FROM products WHERE unit_in_stock < 100 ORDER BY unit_in_stock;

DELIMITER //

CREATE PROCEDURE get_low_stock_products()
BEGIN
	SELECT id, product_name, unit_in_stock FROM products WHERE unit_in_stock < 100 ORDER BY unit_in_stock;
END //

DELIMITER ;

CALL get_low_stock_products();

DELIMITER //

CREATE PROCEDURE get_products_statistics()
BEGIN
	SELECT COUNT(*) AS total_products,
			AVG(list_price) AS avg_list_price,
            SUM(unit_in_stock) AS total_quantity
	FROM products;
    
	SELECT category,
			COUNT(*) AS total_category_products,
			AVG(list_price) AS avg_category_list_price,
            SUM(unit_in_stock) AS total_category_quantity
	FROM products
    GROUP BY category
    ORDER BY category;
END //

DELIMITER ;

CALL get_products_statistics();

SHOW PROCEDURE STATUS WHERE Db = 'northwind';

SHOW CREATE PROCEDURE get_products_statistics;

DROP PROCEDURE IF EXISTS get_low_stock_products;

DELIMITER //

CREATE PROCEDURE get_low_stock_products()
BEGIN
	SELECT id, product_name, unit_in_stock FROM products WHERE unit_in_stock < 200 ORDER BY unit_in_stock;
END //

DELIMITER ;

CALL get_low_stock_products();


DELIMITER //

CREATE PROCEDURE get_low_stock_products(IN p_quantity INT)
BEGIN
	SELECT id, product_name, unit_in_stock FROM products WHERE unit_in_stock <= p_quantity ORDER BY unit_in_stock;
END //

DELIMITER ;

CALL get_low_stock_products(50);

DROP PROCEDURE IF EXISTS get_product_by_id;
DELIMITER //
CREATE PROCEDURE get_product_by_id(IN p_id INT)
BEGIN
	SELECT * FROM products WHERE id = p_id;
END //
DELIMITER ;

CALL get_product_by_id(20);

DELIMITER //
CREATE PROCEDURE get_products_in_price_range(IN p_min_list_price DECIMAL(10,2), IN p_max_list_price DECIMAL(10,2))
BEGIN
	SELECT id, product_name, category, list_price 
    FROM products
    WHERE list_price BETWEEN p_min_list_price AND p_max_list_price
    ORDER BY list_price;
END //
DELIMITER ;

CALL get_products_in_price_range(10, 30);
CALL get_products_in_price_range(50, 100);

DROP PROCEDURE IF EXISTS get_products_count_proc;
DELIMITER //
CREATE PROCEDURE get_products_count_proc(OUT p_count INT)
BEGIN
	SELECT COUNT(*) INTO p_count FROM products;
END //
DELIMITER ;

CALL get_products_count_proc(@total);
SELECT @total;

SET @min_list_price = 10;
SELECT id, product_name, list_price FROM products WHERE list_price < @min_list_price ORDER BY list_price DESC;
SET @min_list_price = 20;
SELECT id, product_name, list_price FROM products WHERE list_price < @min_list_price ORDER BY list_price DESC;

DELIMITER //
CREATE FUNCTION get_products_count()
RETURNS INT
BEGIN
RETURN (SELECT COUNT(*) FROM products);
END //
DELIMITER ;

SET @total = get_products_count();
SELECT @total;

DELIMITER //
CREATE PROCEDURE get_products_with_count(OUT p_count INT)
BEGIN
	SELECT id, product_name, list_price FROM products;
    SELECT COUNT(*) INTO p_count FROM products;
END //
DELIMITER ;

CALL get_products_with_count(@total_products);
SELECT @total_products;

DELIMITER //
CREATE PROCEDURE get_category_avg_price(IN p_category VARCHAR(50), OUT p_avg_list_price DECIMAL(10, 2))
BEGIN
	SELECT AVG(list_price) INTO p_avg_list_price FROM products WHERE category =  p_category;
END //
DELIMITER ;

SELECT DISTINCT category FROM products;

CALL get_category_avg_price('Beverages', @avg_price);
SELECT @avg_price;
SELECT id, product_name, list_price FROM products WHERE list_price > @avg_price ORDER BY list_price ASC;

DROP PROCEDURE IF EXISTS get_category_statistics;
DELIMITER //
CREATE PROCEDURE get_category_statistics(
	IN p_category VARCHAR(50),
    OUT p_count INT,
    OUT p_min_price DECIMAL(10, 2),
    OUT p_avg_price DECIMAL(10, 2),
    OUT p_max_price DECIMAL(10, 2)
)
BEGIN
	SELECT COUNT(*), MIN(list_price), AVG(list_price), MAX(list_price)
		INTO p_count, p_min_price, p_avg_price, p_max_price
	FROM products
    WHERE category = p_category;
END //
DELIMITER ;

CALL get_category_statistics('Beverages', @total_category_count, @category_min_price, @category_avg_price, @category_max_price);
SELECT @total_category_count, @category_min_price, @category_avg_price, @category_max_price;

DROP PROCEDURE IF EXISTS calculate_order_total;
DELIMITER //
CREATE PROCEDURE calculate_order_total(
	IN p_price DECIMAL(10, 2),
    IN p_quantity INT,
    OUT p_total_price DECIMAL(10, 2)
)
BEGIN
	SET p_total_price = p_price * p_quantity;
END //
DELIMITER ;

CALL calculate_order_total(150, 3, @total_price);
SELECT @total_price;

DELIMITER //
CREATE PROCEDURE add_product(
	IN p_name VARCHAR(100),
	IN p_brand VARCHAR(100),
	IN p_category VARCHAR(100),
	IN p_price DECIMAL(10,2),
	IN p_quantity INT
)
BEGIN
	INSERT INTO electronics (name, brand, category, price, quantity)
			VALUES(p_name, p_brand, p_category, p_price, p_quantity);
END //
DELIMITER ;

CALL add_product('Galaxy S25', 'Samsung', 'Smartphone', 900, 20);
SELECT * FROM electronics WHERE name = 'Galaxy S25';

DELIMITER //
CREATE PROCEDURE change_product_price(IN p_id INT, IN p_new_price DECIMAL(10, 2))
BEGIN
	UPDATE electronics SET price = p_new_price WHERE id = p_id;
END //
DELIMITER ;

SELECT id, name, price FROM electronics WHERE id = 1;
CALL change_product_price(1, 850);
SELECT id, name, price FROM electronics WHERE id = 1;

DROP PROCEDURE change_category_price;
DELIMITER //
CREATE PROCEDURE change_category_price(
	IN p_category VARCHAR(100),
    in p_percent DECIMAL(5, 2)
)
BEGIN
	SET @@SQL_SAFE_UPDATES = 0;
	UPDATE electronics SET price = price * (1 + p_percent / 100) WHERE category = p_category AND id > 0;
    SET @@SQL_SAFE_UPDATES = 1;
END //
DELIMITER ;

SELECT name, category, price FROM electronics WHERE category = 'Laptop' ORDER BY price ASC;
CALL change_category_price('Laptop', 10);
SELECT name, category, price FROM electronics WHERE category = 'Laptop' ORDER BY price ASC;

DELIMITER //
CREATE PROCEDURE set_christmas_price(INOUT p_price DECIMAL(10, 2))
BEGIN
	SET p_price = p_price * 0.8;
END //
DELIMITER ;

SET @price = 100;
CALL set_christmas_price(@price);
SELECT @price;

DROP PROCEDURE IF EXISTS classify_product_by_price;
DELIMITER //
CREATE PROCEDURE classify_product_by_price(IN p_id INT, OUT p_result VARCHAR(20))
BEGIN
	DECLARE v_price DECIMAL(10, 2);
	DECLARE v_category VARCHAR(100);
    DECLARE v_avg_price DECIMAL(10, 2);
    
	SELECT price, category INTO v_price, v_category FROM electronics WHERE id = p_id;
    SELECT AVG(price) INTO v_avg_price FROM electronics WHERE category = v_category;
    
    IF v_price > v_avg_price THEN
		SET p_result = 'expensive';
	ELSEIF v_price < v_acg_price THEN
		SET p_result = 'xheap';
	ELSE
		SET p_result = 'average';
	END IF;
END //
DELIMITER ;

CALL classify_product_by_price(3, @result);
SELECT @result;
CALL classify_product_by_price(4, @result);
SELECT @result;