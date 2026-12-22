USE northwind;

SELECT 
	id, 
	creation_date, 
	supplier_id, 
	created_by, 
	status_id, 
	shipping_fee,
	payment_method
FROM purchase_orders;

SELECT 
	po.id,
	s.company AS supplier_company,
	e.first_name AS employee_first_name,
	e.last_name AS employee_last_name,
	pos.status AS order_status,
	po.shipping_fee,
	po.payment_method 
FROM purchase_orders po
JOIN suppliers s
	ON po.supplier_id  = s.id
LEFT JOIN employees e
	ON po.created_by = e.id
LEFT JOIN purchase_order_status pos
	ON po.status_id = pos.id;