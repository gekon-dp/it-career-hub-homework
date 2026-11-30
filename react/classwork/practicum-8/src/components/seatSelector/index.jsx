import styles from "./styles.module.css";

// Принимаем данные и колбэки от родительского компонента EventBooking
function SeatSelector({ seats, selectedSeats, onToggleSeat, onResetSeats }) {
  return (
    <div className={styles.selectorWrapper}>
      {/* Визуальная дуга сцены */}
      <div className={styles.stageContainer}>
        <div className={styles.stageArc}></div>
        <span className={styles.stageLabel}>STAGE</span>
      </div>

      {/* Сетка кресел (10 колонок в ряд) */}
      <div className={styles.seatsGrid}>
        {/* Проходимся по каждому объекту места из массива seats */}
        {seats.map((seat) => {
          // Проверяем, выбрано ли текущее место пользователем (true или false)
          const isSelected = selectedSeats.includes(seat.id);

          return (
            <button
              // Уникальный ключ key нужен React для быстрой перерисовки элементов списка
              key={seat.id}
              type="button"
              // Если seat.isBooked === true, браузер блокирует кнопку от нажатий
              disabled={seat.isBooked}
              // При клике передаём id нажатого места наверх в родительский компонент
              onClick={() => onToggleSeat(seat.id)}
              // Выбираем нужный CSS-класс: занятое (booked), выбранное (selected) или обычное
              className={`${styles.seatBtn} ${
                seat.isBooked
                  ? styles.booked
                  : isSelected
                    ? styles.selected
                    : ""
              }`}>
              {/* Отображаем название места на кнопке (например, 1A) */}
              {seat.label}
            </button>
          );
        })}
      </div>

      {/* Легенда статусов под схемой зала */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.legendBox} ${styles.availableBox}`}></span>
          <span>Доступно</span>
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.legendBox} ${styles.selectedBox}`}></span>
          <span>Выбрано</span>
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.legendBox} ${styles.bookedBox}`}></span>
          <span>Занято</span>
        </div>
      </div>

      {/* Нижняя панель итогов */}
      <div className={styles.summary}>
        <span className={styles.summaryLabel}>Selected Seats:</span>

        {/* Если выбрано хотя бы 1 место — показываем теги и кнопку сброса, иначе — текст-заглушку */}
        {selectedSeats.length > 0 ? (
          <div className={styles.summaryActions}>
            <div className={styles.tags}>
              {/* Перебираем массив выбранных id */}
              {selectedSeats.map((seatId) => {
                // Находим полный объект кресла в массиве seats, чтобы получить его название (label)
                const seatObj = seats.find((item) => item.id === seatId);

                return (
                  <span key={seatId} className={styles.tag}>
                    {/* Выводим название места (например, 1A) вместо числового id */}
                    {seatObj ? seatObj.label : seatId}
                  </span>
                );
              })}
            </div>

            {/* Кнопка очистки: при нажатии вызывает функцию handleResetSeats из родителя */}
            <button
              type="button"
              onClick={onResetSeats}
              className={styles.resetBtn}>
              Сбросить
            </button>
          </div>
        ) : (
          <span className={styles.emptyText}>места не выбраны</span>
        )}
      </div>
    </div>
  );
}

export default SeatSelector;
