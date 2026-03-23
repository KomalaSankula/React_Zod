import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const checkUsernameAvailability = async (username: string) => {
  await new Promise((res) => setTimeout(res, 1000));
  const takenUsernames = ["admin", "user", "test"];
  return !takenUsernames.includes(username.toLowerCase());
};

const schema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .refine(async (value) => await checkUsernameAvailability(value), "Username already taken"),
});

type FormData = z.infer<typeof schema>;

const UsernameForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValidating },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Username Available ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("username")} placeholder="Enter username" />
      {isValidating && <p>Checking availability...</p>}
      {errors.username && <p style={{ color: "red" }}>{errors.username.message}</p>}
      <button type="submit">Submit</button>
    </form>
  );
};

export default UsernameForm;