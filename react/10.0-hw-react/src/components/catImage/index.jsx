import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./styles.module.css";

const API_URL = "https://api.thecatapi.com/v1/images/search";

export const CatImage = () => {
  const [catUrl, setCatUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Загрузка первого кота при монтировании
  useEffect(() => {
    let ignore = false;

    const loadInitialCat = async () => {
      try {
        const response = await axios.get(API_URL);
        if (!ignore && response.data?.length > 0) {
          setCatUrl(response.data[0].url);
        }
      } catch (err) {
        if (!ignore) {
          setError("Не удалось загрузить котика. Попробуйте ещё раз.");
          console.error("Ошибка при запросе к API:", err);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadInitialCat();

    return () => {
      ignore = true;
    };
  }, []);

  // Загрузка нового кота по нажатию на кнопку
  const handleLoadNewImage = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await axios.get(API_URL);
      if (response.data?.length > 0) {
        setCatUrl(response.data[0].url);
      }
    } catch (err) {
      setError("Не удалось загрузить котика. Попробуйте ещё раз.");
      console.error("Ошибка при запросе к API:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Random Cat Image</h1>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.imageWrapper}>
        {isLoading ? (
          <p className={styles.loadingText}>Загрузка котика...</p>
        ) : (
          catUrl && (
            <img src={catUrl} alt="Random cute cat" className={styles.image} />
          )
        )}
      </div>

      <button
        type="button"
        onClick={handleLoadNewImage}
        disabled={isLoading}
        className={styles.button}>
        {isLoading ? "Loading..." : "Load New Image"}
      </button>
    </div>
  );
};
