import { connect } from "react-redux";
import { setFilter } from "../../redux/actions";
import { UserItem } from "../userItem";
import styles from "./styles.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const UserListComponent = ({ users, filter, setFilter }) => {
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(filter.toLowerCase().trim()),
  );

  if (filteredUsers.length === 0) {
    return (
      <div className={styles.emptyBox}>
        <p className={styles.emptyText}>Пользователи не найдены</p>
        <button
          type="button"
          onClick={() => setFilter("")}
          className={styles.resetButton}>
          Сбросить поиск
        </button>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {filteredUsers.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </ul>
  );
};

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export const UserList = connect(mapStateToProps, { setFilter })(
  UserListComponent,
);
