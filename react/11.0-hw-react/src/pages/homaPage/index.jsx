import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Добро пожаловать в мой блог о React</h1>
      <p className={styles.description}>
        Здесь собраны заметки о современной фронтенд-разработке, хуках,
        архитектуре приложений и маршрутизации.
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={() => navigate("/articles")}>
        Перейти к статьям
      </button>
    </div>
  );
};
