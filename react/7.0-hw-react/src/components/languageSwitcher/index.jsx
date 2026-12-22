import { useContext } from "react";
import { LanguageContext } from "../../context";
import styles from "./styles.module.css";

export const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  return (
    <button className={styles.button} onClick={toggleLanguage}>
      {language === "en" ? "Switch language" : "Сменить язык"}
    </button>
  );
};
