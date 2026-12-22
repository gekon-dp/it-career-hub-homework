import { useForm } from "react-hook-form";
import styles from "./styles.module.css";

export const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  // Отслеживаем текущее значение первого поля
  const firstFieldValue = watch("firstField", "");

  // Второе поле появляется, когда в первом введено больше 5 символов (минимум 6)
  const isFirstFieldValid = firstFieldValue.length > 5;

  const onSubmit = (data) => {
    console.log("Отправленные данные:", data);
    alert(
      `Форма отправлена!\nFirst Field: ${data.firstField}\nSecond Field: ${data.secondField}`,
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.fieldGroup}>
        <label htmlFor="firstField" className={styles.label}>
          First Field
        </label>
        <input
          id="firstField"
          type="text"
          className={styles.input}
          {...register("firstField", {
            required: "Поле обязательно для заполнения",
            minLength: {
              value: 6,
              message: "Введите больше 5 символов (минимум 6)",
            },
          })}
        />
        {errors.firstField && (
          <span className={styles.error}>{errors.firstField.message}</span>
        )}
      </div>

      {isFirstFieldValid && (
        <div className={styles.fieldGroup}>
          <label htmlFor="secondField" className={styles.label}>
            Second Field
          </label>
          <input
            id="secondField"
            type="text"
            className={styles.input}
            {...register("secondField", {
              required: "Заполните второе поле",
            })}
          />
          {errors.secondField && (
            <span className={styles.error}>{errors.secondField.message}</span>
          )}
        </div>
      )}

      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
};
