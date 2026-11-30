import { useForm } from "react-hook-form";
function RegistrationForm() {
  const { register, watch } = useForm();

  const selectedOption = watch("regOption");

  return (
    <form>
      <select {...register("regOption")}>
        <option value="personReg">person</option>
        <option value="companyReg">company</option>
      </select>
      <input type="text" {...register("username")} placeholder="User Name" />

      {selectedOption === "personReg" && (
        <input type="text" {...register("name")} placeholder="Name" />
      )}

      {selectedOption === "companyReg" && (
        <input
          type="text"
          {...register("companyName")}
          placeholder="Company Name"
        />
      )}
    </form>
  );
}
export default RegistrationForm;
