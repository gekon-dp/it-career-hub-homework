// Импортируем хук useState для хранения и обновления списка выбранных мест
import { useState } from "react";

// Импортируем дочерние компоненты и модульные стили
import EventDetails from "../eventDetails";
import SeatSelector from "../seatSelector";
import styles from "./styles.module.css";

// Статические данные о концерте
const eventData = {
  title: "Concert of the Year",
  date: "2023-12-01",
  location: "City Arena",
};

// Массив букв для 10 мест в каждом ряду
const seatLetters = ["A", "B", "C", "D", "E", "F", "G"];

// Список названий мест, которые уже выкуплены и недоступны для выбора
const bookedSeats = ["1C", "1D", "2E", "3B", "3C"];

// Автоматически генерируем массив из 30 объектов мест (3 ряда по 10 мест)
const seatsData = [];
let currentId = 1;

for (let row = 1; row <= 3; row++) {
  for (let letter of seatLetters) {
    // Формируем название места, например: '1A', '1B' ... '3J'
    const seatLabel = `${row}${letter}`;

    seatsData.push({
      id: currentId++, // Уникальный числовой id от 1 до 30
      label: seatLabel, // Отображаемое имя кресла
      isBooked: bookedSeats.includes(seatLabel), // true, если место в списке занятых, иначе false
    });
  }
}

function EventBooking() {
  // Состояние selectedSeats хранит массив id выбранных пользователем мест.
  // Начальное значение — пустой массив [].
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Обработчик клика по креслу: добавляет место в выбранные или убирает, если оно уже выбрано
  const handleToggleSeat = (seatId) => {
    // Находим объект нажатого места в общем списке
    const targetSeat = seatsData.find((seat) => seat.id === seatId);

    // Защита: если место занято (isBooked === true), выходим из функции и ничего не меняем
    if (targetSeat?.isBooked) return;

    // Обновляем массив выбранных мест на основе предыдущего состояния (prevSeats)
    setSelectedSeats((prevSeats) =>
      prevSeats.includes(seatId)
        ? // Если id уже есть в массиве — удаляем его с помощью filter
          prevSeats.filter((id) => id !== seatId)
        : // Если id ещё нет — добавляем в конец нового массива и сортируем по возрастанию
          [...prevSeats, seatId].sort((a, b) => a - b),
    );
  };

  // Обработчик кнопки «Сбросить»: очищает все выбранные места, возвращая пустой массив []
  const handleResetSeats = () => {
    setSelectedSeats([]);
  };

  return (
    <div className={styles.bookingCard}>
      {/* Передаём информацию о событии в дочерний компонент через props */}
      <EventDetails
        title={eventData.title}
        date={eventData.date}
        location={eventData.location}
      />

      {/* Передаём список всех мест, массив выбранных id и две функции-обработчика */}
      <SeatSelector
        seats={seatsData}
        selectedSeats={selectedSeats}
        onToggleSeat={handleToggleSeat}
        onResetSeats={handleResetSeats}
      />
    </div>
  );
}

export default EventBooking;
