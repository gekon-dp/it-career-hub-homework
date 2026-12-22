import { useState } from "react";
import { ValueDisplay } from "./components/valueDisplay";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="app-container">
      <h1 className="title">Отслеживание значений</h1>
      <input
        type="text"
        className="text-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите текст..."
      />
      <ValueDisplay value={text} />
    </div>
  );
}

export default App;
