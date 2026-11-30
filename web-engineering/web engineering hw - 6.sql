SELECT 
    c.first_name, 
    c.last_name, 
    a.address, 
    a.phone
FROM sakila.customer AS c
JOIN sakila.address AS a ON c.address_id = a.address_id;

SELECT 
    f.title, 
    c.name AS category
FROM sakila.film AS f
JOIN sakila.film_category AS fc ON f.film_id = fc.film_id
JOIN sakila.category AS c ON fc.category_id = c.category_id;


SELECT 
    c.first_name AS first_name_client, 
    c.last_name AS last_name_client, 
    s.first_name AS first_name_staff, 
    s.last_name AS last_name_staff
FROM sakila.customer AS c
JOIN sakila.store AS st ON c.store_id = st.store_id
JOIN sakila.staff AS s ON st.manager_staff_id = s.staff_id;



SELECT 
    f.title, 
    a.first_name, 
    a.last_name
FROM sakila.film AS f
JOIN sakila.film_actor AS fa ON f.film_id = fa.film_id
JOIN sakila.actor AS a ON fa.actor_id = a.actor_id;


SELECT 
    c.first_name, 
    c.last_name, 
    r.rental_date
FROM sakila.customer AS c
JOIN sakila.rental AS r ON c.customer_id = r.customer_id;
