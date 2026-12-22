import { Filter } from "./components/filter";
import { UserList } from "./components/userList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">Список пользователей</h1>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
