// Импортируем родительский компонент бронирования и стили контейнера страницы
import EventBooking from "./components/eventBooking";
import "./App.css";

function App() {
  return (
    // Внешний контейнер на всю высоту экрана (100vh), который центрирует карточку по вертикали и горизонтали
    <div className="pageWrapper">
      <EventBooking />
    </div>
  );
}

// Экспортируем App по умолчанию, чтобы его мог загрузить main.jsx
export default App;
