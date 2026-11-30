import { useForm } from "react-hook-form";

const regFormValidation = {
  username: {
    required: { value: true, message: "User name is required!" },
    minLength: {
      value: 2,
      message: "User name should consist of at least two letters",
    },
    maxLength: {
      value: 32,
      message: "User name shouldn't consist of more then 32 letters",
    },
    pattern: {
      value: /^[A-Za-z]+$/i,
      message: "User name should consist of only letters",
    },
  },
  email: {
    required: { value: true, message: "Email is required!" },
    pattern: {
      value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,6}$/i,
      message: "Invalid email address",
    },
  },
};

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const sendData = (data) => {
    console.log("Sending data:", data);
  };

  return (
    <form onSubmit={handleSubmit(sendData)}>
      <label htmlFor="username">User Name</label>
      <input
        id="username"
        type="text"
        {...register("username", regFormValidation.username)}
      />

      {errors.username && <p>{errors.username.message}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="text"
        {...register("email", regFormValidation.email)}
      />
      {errors.email && <p>{errors.email.message}</p>}
      <button type="submit">Send</button>
    </form>
  );
}
export default RegistrationForm;
