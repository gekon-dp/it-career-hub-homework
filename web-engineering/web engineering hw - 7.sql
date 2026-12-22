USE others;

-- 1. Анализ взрослой аудитории
WITH adults AS (
    SELECT *
    FROM titanic
    WHERE age >= 18
)
SELECT 
    COUNT(*) AS adults_count,
    AVG(age) AS avg_age
FROM adults;

-- 2. Анализ выживаемости женщин
WITH female_passengers AS (
    SELECT *
    FROM titanic
    WHERE sex = 'female'
)
SELECT 
    COUNT(*) AS total_females,
    SUM(survived) AS survived_females,
    AVG(survived) AS survival_rate
FROM female_passengers;

-- 3. Сравнение классов обслуживания
WITH class_stats AS (
    SELECT 
        pclass,
        COUNT(*) AS passengers_count,
        AVG(age) AS avg_age,
        AVG(survived) AS survival_rate
    FROM titanic
    GROUP BY pclass
)
SELECT *
FROM class_stats
ORDER BY survival_rate DESC;

-- 4. Анализ стоимости билетов
WITH fare_by_class AS (
    SELECT 
        pclass,
        AVG(fare) AS avg_class_fare
    FROM titanic
    GROUP BY pclass
)
SELECT 
    t.pclass,
    t.fare,
    t.fare - f.avg_class_fare AS fare_diff
FROM titanic AS t
JOIN fare_by_class AS f ON t.pclass = f.pclass;

-- 5. Пассажиры старше среднего возраста
SELECT 
    passenger_id,
    age,
    pclass
FROM titanic
WHERE age > (
    SELECT AVG(age) 
    FROM titanic
);

-- 6. Пассажиры с дорогими билетами в своем классе
SELECT 
    passenger_id,
    pclass,
    fare
FROM titanic AS t1
WHERE fare > (
    SELECT AVG(fare)
    FROM titanic AS t2
    WHERE t2.pclass = t1.pclass
);

-- 7. Самые возрастные пассажиры каждого класса
SELECT 
    passenger_id,
    pclass,
    age
FROM titanic AS t1
WHERE age = (
    SELECT MAX(age)
    FROM titanic AS t2
    WHERE t2.pclass = t1.pclass
);