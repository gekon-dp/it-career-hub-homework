import { useForm } from "react-hook-form";

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
  } = useForm();
  return (
    <form style={{ maxWidth: "120px" }}>
      <label htmlFor="name">Name: </label>
      <input
        id="name"
        placeholder="Name"
        {...register("name", { required: true })}
      />
      <label htmlFor="lastname">Last Name: </label>
      <input
        id="lastname"
        placeholder="Name"
        {...register("lastname", { required: true })}
      />

      <div>
        <p>{isDirty ? "Changes have been true" : "No changes yet"}</p>
        <p>{isValid ? "Form is valid" : "Form is invalid"}</p>
      </div>
    </form>
  );
}
export default RegistrationForm;
