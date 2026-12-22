import { useParams, useNavigate } from "react-router-dom";
import { articles } from "../../data/articles";
import styles from "./styles.module.css";

export const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const article = articles.find((item) => item.id === id);

  if (!article) {
    return (
      <div className={styles.container}>
        <h2 className={styles.notFound}>Статья не найдена</h2>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/articles")}>
          ← Вернуться к списку статей
        </button>
      </div>
    );
  }

  return (
    <article className={styles.container}>
      <button
        type="button"
        className={styles.backButton}
        onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <h1 className={styles.title}>{article.title}</h1>
      <p className={styles.content}>{article.content}</p>
    </article>
  );
};
