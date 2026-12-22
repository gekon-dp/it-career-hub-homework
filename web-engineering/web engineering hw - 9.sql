USE uber;

-- 1. Проблемные города
SELECT 
    t.pickup_location_id AS city_id,
    COUNT(t.trip_id) AS trip_cnt,
    COUNT(c.cancel_id) AS cancels_cnt,
    COUNT(c.cancel_id) * 1.0 / COUNT(t.trip_id) AS cancel_rate
FROM trips AS t
LEFT JOIN cancellations AS c 
    ON t.trip_id = c.trip_id
GROUP BY t.pickup_location_id;

-- 2. Динамика активности пользователей
SELECT 
    rider_id,
    requested_at,
    COUNT(*) OVER(PARTITION BY rider_id ORDER BY requested_at, trip_id) AS cumulative_trips
FROM trips;

-- 3. Пользовательская ценность (Способ 1: через GROUP BY)
SELECT 
    rider_id,
    SUM(total_fare) AS total_spent,
    COUNT(*) AS trips_cnt,
    AVG(total_fare) AS avg_check
FROM trips
GROUP BY rider_id;

-- 3. Пользовательская ценность (Способ 2: через оконные функции)
SELECT DISTINCT
    rider_id,
    SUM(total_fare) OVER(PARTITION BY rider_id) AS total_spent,
    COUNT(*) OVER(PARTITION BY rider_id) AS trips_cnt,
    AVG(total_fare) OVER(PARTITION BY rider_id) AS avg_check
FROM trips;
