import { Provider } from "react-redux";
import { store } from "./redux/store";
import { User } from "./components/user";
import { UserForm } from "./components/userForm";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <h1 className="app-title">Управление профилем</h1>
        <User />
        <UserForm />
      </div>
    </Provider>
  );
}

export default App;
