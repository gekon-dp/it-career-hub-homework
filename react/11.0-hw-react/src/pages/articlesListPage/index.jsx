import { Link } from "react-router-dom";
import { articles } from "../../data/articles";
import styles from "./styles.module.css";

export const ArticlesListPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Список статей</h1>
      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.id} className={styles.card}>
            <h2 className={styles.cardTitle}>
              <Link to={`/articles/${article.id}`} className={styles.link}>
                {article.title}
              </Link>
            </h2>
            <p className={styles.summary}>{article.summary}</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>
              Читать далее →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
