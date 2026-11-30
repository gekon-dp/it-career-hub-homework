// Импортируем хуки useState (для хранения данных) и useEffect (для запроса при загрузке)
import { useState, useEffect } from "react";
// Импортируем библиотеку axios для отправки HTTP-запросов к API
import axios from "axios";
// Импортируем модульные стили
import styles from "./styles.module.css";

function UserProfile() {
  // Состояние user: хранит объект с данными пользователя.
  // Пока ответ с сервера не пришёл, значение равно null.
  const [user, setUser] = useState(null);

  // Асинхронная функция для загрузки случайного пользователя
  const fetchUser = async () => {
    try {
      // Сбрасываем user в null перед новым запросом, чтобы показать надпись "Loading..."
      setUser(null);

      // Отправляем GET-запрос на актуальный адрес API и ждём результат
      const response = await axios.get("https://randomuser.me/api/");

      // В актуальном API (v1.4) данные пользователя находятся в первом элементе массива results
      const userData = response.data.results[0];

      // Записываем объект пользователя в состояние — React автоматически обновит интерфейс
      setUser(userData);
    } catch (error) {
      // Если возникла ошибка сети или сервера, выводим её в консоль браузера
      console.error("Ошибка при загрузке пользователя:", error);
    }
  };

  // Хук useEffect с пустым массивом зависимостей [] срабатывает один раз при монтировании компонента
  useEffect(() => {
    fetchUser();
  }, []);

  // Условный рендеринг: пока user === null (данные ещё загружаются), показываем индикатор загрузки
  if (!user) {
    return (
      <div className={styles.card}>
        <p className={styles.loading}>Loading...</p>
      </div>
    );
  }

  // Когда данные загружены, отрисовываем карточку с информацией о пользователе
  return (
    <div className={styles.card}>
      {/* Фотография пользователя */}
      <img
        src={user.picture.large}
        alt={`${user.name.first} ${user.name.last}`}
        className={styles.avatar}
      />

      {/* Обращение, имя и фамилия (например, Madame Claudine Dufour) */}
      <h2 className={styles.name}>
        {user.name.title} {user.name.first} {user.name.last}
      </h2>

      {/* Блок с контактами и адресом */}
      <div className={styles.infoList}>
        <p className={styles.infoItem}>
          <strong>Email:</strong> {user.email}
        </p>
        <p className={styles.infoItem}>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p className={styles.infoItem}>
          <strong>Location:</strong> {user.location.city},{" "}
          {user.location.country}
        </p>
      </div>

      {/* Кнопка загрузки нового случайного пользователя */}
      <button type="button" onClick={fetchUser} className={styles.button}>
        Load New User
      </button>
    </div>
  );
}

export default UserProfile;
