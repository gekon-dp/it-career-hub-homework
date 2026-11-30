import styles from "./styles.module.css";

// Получаем title, date и location из объекта props с помощью деструктуризации
function EventDetails({ title, date, location }) {
  return (
    <div className={styles.details}>
      {/* Декоративный бейдж сверху */}
      <span className={styles.badge}>LIVE CONCERT</span>

      {/* Выводим значения из props внутри фигурных скобок {} */}
      <h1 className={styles.title}>{title}</h1>

      <div className={styles.meta}>
        <span className={styles.info}>📅 {date}</span>
        <span className={styles.dot}>•</span>
        <span className={styles.info}>📍 {location}</span>
      </div>
    </div>
  );
}

export default EventDetails;
