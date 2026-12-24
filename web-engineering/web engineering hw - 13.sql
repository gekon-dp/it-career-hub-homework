-- 1. Строки из таблицы suppliers, где company имеет значение Supplier A
SELECT *
FROM suppliers
WHERE company = 'Supplier A';

-- 2. Все строки из order_details, где purchase_order_id не указано + расчёт total_price
SELECT 
    *, 
    quantity * unit_price AS total_price
FROM order_details
WHERE purchase_order_id IS NULL;

-- 3. Дата, которая будет через 51 день
SELECT DATE_ADD(CURDATE(), INTERVAL 51 DAY) AS date_in_51_days;

-- 4. Количество уникальных заказов purchase_order_id
SELECT COUNT(DISTINCT purchase_order_id) AS unique_orders_count
FROM order_details;

-- 5. Все столбцы order_details + payment_method из purchase_orders (только где метод оплаты известен)
SELECT 
    od.*, 
    po.payment_method
FROM order_details AS od
JOIN purchase_orders AS po 
    ON od.purchase_order_id = po.id
WHERE po.payment_method IS NOT NULL;
