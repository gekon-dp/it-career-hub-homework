USE uber;

-- 1. Нумерация отзывов по пользователю
SELECT 
    review_id,
    reviewee_id,
    reviewed_at,
    ROW_NUMBER() OVER(PARTITION BY reviewee_id ORDER BY reviewed_at, review_id) AS rn
FROM reviews;

-- 2. Глобальная нумерация поездок по длительности
SELECT 
    trip_id,
    duration_mins,
    ROW_NUMBER() OVER(ORDER BY duration_mins DESC, trip_id) AS rn
FROM trips;

-- 3. Изменение длительности поездок водителя
SELECT 
    trip_id,
    driver_id,
    duration_mins,
    duration_mins - LAG(duration_mins) OVER(PARTITION BY driver_id ORDER BY requested_at, trip_id) AS duration_diff
FROM trips;

-- 4. Первая стоимость поездки в городе
SELECT 
    t.trip_id,
    l.city,
    t.total_fare,
    FIRST_VALUE(t.total_fare) OVER(
        PARTITION BY l.city 
        ORDER BY t.requested_at, t.trip_id
    ) AS first_fare_in_city
FROM trips AS t
JOIN locations AS l 
    ON t.pickup_location_id = l.location_id;

-- 5. Последняя стоимость поездки водителя
SELECT 
    trip_id,
    driver_id,
    total_fare,
    LAST_VALUE(total_fare) OVER(
        PARTITION BY driver_id 
        ORDER BY requested_at, trip_id
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS last_fare
FROM trips;

-- 6. Вторая поездка пассажира
SELECT 
    trip_id,
    rider_id,
    requested_at,
    NTH_VALUE(trip_id, 2) OVER(
        PARTITION BY rider_id 
        ORDER BY requested_at, trip_id
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS second_trip_id
FROM trips;
