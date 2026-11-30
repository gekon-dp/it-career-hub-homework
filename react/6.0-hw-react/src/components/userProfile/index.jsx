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
  // Счётчик запросов. Первая загрузка идёт при монтировании (0),
  // каждая кнопка увеличивает его и запускает новый запрос в эффекте.
  const [requestId, setRequestId] = useState(0);

  // Хук useEffect запрашивает пользователя при монтировании и при каждом новом requestId.
  // setUser вызывается в колбэке ответа API, а не синхронно в теле эффекта.
  useEffect(() => {
    let ignore = false;

    axios
      .get("https://randomuser.me/api/")
      .then((response) => {
        // В актуальном API (v1.4) данные пользователя находятся в первом элементе массива results
        if (!ignore) {
          setUser(response.data.results[0]);
        }
      })
      .catch((error) => {
        // Если возникла ошибка сети или сервера, выводим её в консоль браузера
        console.error("Ошибка при загрузке пользователя:", error);
      });

    return () => {
      ignore = true;
    };
  }, [requestId]);

  // Сбрасываем карточку в состояние загрузки и запрашиваем нового пользователя
  const loadNewUser = () => {
    setUser(null);
    setRequestId((currentId) => currentId + 1);
  };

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
      <button type="button" onClick={loadNewUser} className={styles.button}>
        Load New User
      </button>
    </div>
  );
}

export default UserProfile;
