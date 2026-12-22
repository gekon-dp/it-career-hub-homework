import { useState, useEffect } from "react";
import styles from "./styles.module.css";

export const ListItems = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    console.log("Компонент ListItems обновлен");
  }, []);

  const addItem = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newItem = {
      id: crypto.randomUUID(),
      text: inputValue,
    };

    setItems((prevItems) => [...prevItems, newItem]);
    setInputValue("");
  };

  return (
    <div className={styles.container}>
      <h2>Список элементов</h2>
      <form onSubmit={addItem} className={styles.form}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите текст..."
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Добавить
        </button>
      </form>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
};
