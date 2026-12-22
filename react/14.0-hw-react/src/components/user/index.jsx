import { connect } from "react-redux";
import styles from "./styles.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const UserComponent = ({ name, status }) => {
  return (
    <div className={styles.card}>
      <h2 className={styles.heading}>Профиль пользователя</h2>
      <p className={styles.info}>
        <strong>Имя:</strong> {name}
      </p>
      <p className={styles.info}>
        <strong>Статус:</strong> <span className={styles.badge}>{status}</span>
      </p>
    </div>
  );
};

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});

export const User = connect(mapStateToProps)(UserComponent);
