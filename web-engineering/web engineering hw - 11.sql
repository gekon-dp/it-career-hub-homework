USE Uber;

DELIMITER //

DROP FUNCTION IF EXISTS trip_category //

CREATE FUNCTION trip_category(dist DOUBLE)
RETURNS VARCHAR(10)
DETERMINISTIC
BEGIN
    IF dist < 5 THEN
        RETURN 'short';
    ELSEIF dist <= 15 THEN
        RETURN 'medium';
    ELSE
        RETURN 'long';
    END IF;
END //

DELIMITER ;

SELECT 
    trip_id, TRIP_CATEGORY(distance_km) AS category
FROM
    trips;


DELIMITER //

DROP FUNCTION IF EXISTS is_good_driver //

CREATE FUNCTION is_good_driver(active TINYINT(1), rating DOUBLE)
RETURNS TINYINT(1)
DETERMINISTIC
BEGIN
    IF active = 1 AND rating >= 4 THEN
        RETURN 1;
    ELSE
        RETURN 0;
    END IF;
END //

DELIMITER ;

SELECT 
    SUM(IS_GOOD_DRIVER(is_active, rating)) AS good_drivers
FROM
    drivers;