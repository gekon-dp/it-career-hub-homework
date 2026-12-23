USE `100726-wdm_heiko`;

-- 1. Получение цены книги
-- Текст процедуры
DROP PROCEDURE IF EXISTS get_price;
DELIMITER //
CREATE PROCEDURE get_price(
    IN p_id INT,
    OUT p_price DECIMAL(10, 2)
)
BEGIN
    SELECT price 
    INTO p_price
    FROM bookstore
    WHERE id = p_id;
END //
DELIMITER ;

-- Вызов процедуры
CALL get_price(1, @book_price);

-- Запрос для просмотра результата вызова процедуры
SELECT @book_price AS book_price;

-- 2. Массовая скидка на книги автора
-- Текст процедуры
DROP PROCEDURE IF EXISTS discount_by_author;
DELIMITER //
CREATE PROCEDURE discount_by_author(
    IN p_author VARCHAR(100),
    IN p_discount DECIMAL(5, 2)
)
BEGIN
    UPDATE bookstore
    SET price = price * (1 - p_discount / 100)
    WHERE author = p_author;
END //
DELIMITER ;

-- Вызов процедуры
SET SQL_SAFE_UPDATES = 0;
CALL discount_by_author('George Orwell', 15);
SET SQL_SAFE_UPDATES = 1;

-- Запрос для просмотра результата вызова процедуры
SELECT * 
FROM bookstore 
WHERE author = 'George Orwell';

-- 3. Продажа с возвратом остатка
-- Текст процедуры
DROP PROCEDURE IF EXISTS sell_with_remaining;
DELIMITER //
CREATE PROCEDURE sell_with_remaining(
    IN p_id INT,
    OUT p_remaining INT
)
BEGIN
    UPDATE bookstore
    SET quantity = quantity - 1
    WHERE id = p_id AND quantity > 0;

    SELECT quantity 
    INTO p_remaining
    FROM bookstore
    WHERE id = p_id;
END //
DELIMITER ;

-- Вызов процедуры
CALL sell_with_remaining(1, @remaining_stock);

-- Запрос для просмотра результата вызова процедуры
SELECT @remaining_stock AS remaining_stock;