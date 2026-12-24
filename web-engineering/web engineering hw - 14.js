// Задача 1: Выборка по Ford (2015-2018)
db.UK_used_cars.find({
    manufacturer: "Ford",
    year: { $gte: 2015, $lte: 2018 }
})
.sort({ price: 1 })
.skip(5)
.limit(15);

// Задача 2: Фильтрация по налогу
db.UK_used_cars.find({
    tax: { $nin: [0, 145] }
})
.sort({ mileage: 1 })
.limit(50);

// Задача 3: Малолитражки ИЛИ супер-эко
db.UK_used_cars.find({
    $or: [
        { engineSize: { $lt: 1.5 } },
        { mpg: { $gt: 60.0 } }
    ]
})
.sort({ year: -1, price: 1 })
.limit(12);

// Задача 4: Дорогой "не-автомат" (вторая страница: 11–20)
db.UK_used_cars.find({
    transmission: { $ne: "Automatic" },
    price: { $gt: 20000 }
})
.sort({ price: -1 })
.skip(10)
.limit(10);

// Задача 5: Альтернативные виды топлива
db.UK_used_cars.find({
    fuelType: { $nin: ["Petrol", "Diesel"] }
})
.sort({ mpg: -1 })
.limit(25);
