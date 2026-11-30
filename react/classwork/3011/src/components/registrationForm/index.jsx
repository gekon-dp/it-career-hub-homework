import { useForm } from "react-hook-form";
function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const registration = (data) => {
    console.log("Registred!");
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(registration)}>
      <div>
        <label> User name: </label>
        <input
          type="text"
          {...register("username", {
            required: { value: true, message: "User name is required!" },
          })}
        />
        {errors.username && <p>{errors.username.message}</p>}
      </div>
      <button type="submit">Register</button>
    </form>
  );
}
export default RegistrationForm;
