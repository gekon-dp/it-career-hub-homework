import { connect } from "react-redux";
import { setFilter } from "../../redux/actions";
import styles from "./styles.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const FilterComponent = ({ filter, setFilter }) => {
  return (
    <div className={styles.filterContainer}>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Поиск пользователей по имени..."
        className={styles.input}
      />
    </div>
  );
};

const mapStateToProps = (state) => ({
  filter: state.filter,
});

export const Filter = connect(mapStateToProps, { setFilter })(FilterComponent);
