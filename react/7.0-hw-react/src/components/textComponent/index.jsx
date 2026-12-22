import { useContext } from "react";
import { LanguageContext } from "../../context";
import styles from "./styles.module.css";

export const TextComponent = () => {
  const { language } = useContext(LanguageContext);

  return (
    <h1 className={styles.title}>
      {language === "en"
        ? "English language was chosen"
        : "Был выбран русский язык"}
    </h1>
  );
};
