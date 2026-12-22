import styles from './styles.module.css';

export const UserItem = ({ user }) => {
  return <li className={styles.item}>{user.name}</li>;
};
