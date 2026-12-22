import { useState } from "react";
import { connect } from "react-redux";
import { setUserInfo } from "../../redux/actions";
import styles from "./styles.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const UserFormComponent = ({ setUserInfo }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !status.trim()) {
      setError("Пожалуйста, заполните оба поля перед сохранением.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Имя должно содержать минимум 2 символа.");
      return;
    }

    setError("");
    setUserInfo({
      name: name.trim(),
      status: status.trim(),
    });
    setName("");
    setStatus("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.heading}>Редактировать данные</h2>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.field}>
        <label htmlFor="userName" className={styles.label}>
          Новое имя
        </label>
        <input
          id="userName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Введите имя..."
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="userStatus" className={styles.label}>
          Новый статус
        </label>
        <input
          id="userStatus"
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Например: Работаю над React"
          className={styles.input}
        />
      </div>

      <button type="submit" className={styles.button}>
        Сохранить изменения
      </button>
    </form>
  );
};

export const UserForm = connect(null, { setUserInfo })(UserFormComponent);
