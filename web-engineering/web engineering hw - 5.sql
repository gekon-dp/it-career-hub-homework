SELECT 
    pclass, 
    AVG(age) AS avg_age
FROM others.titanic
WHERE age IS NOT NULL
GROUP BY pclass
ORDER BY pclass;

SELECT 
    pclass, 
    COUNT(*) AS children_count
FROM others.titanic
WHERE age < 18
GROUP BY pclass
ORDER BY pclass;

SELECT
    sex,
    MAX(age) as max_age
FROM others.titanic
WHERE sex IN ('male', 'female')
GROUP BY sex;

SELECT
    pclass,
    SUM(fare) AS total_fare
FROM others.titanic
WHERE pclass IN (1, 2, 3)
GROUP BY pclass
ORDER BY pclass;

SELECT 
    embarked, 
    AVG(age) AS avg_age
FROM others.titanic
WHERE embarked IN ('C', 'Q', 'S') 
  AND age IS NOT NULL
GROUP BY embarked
HAVING AVG(age) > 30;

SELECT 
    pclass, 
    MIN(age) AS min_age
FROM others.titanic
WHERE pclass IN (1, 2, 3) 
  AND age > 0
GROUP BY pclass
ORDER BY pclass;




    