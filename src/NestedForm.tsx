import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod Schema (Nested)
const schema = z.object({
  user: z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
  }),
  address: z.object({
    city: z.string().min(1, "City is required"),
    country: z.string().min(1, "Country is required"),
    zip: z.string().min(5, "ZIP must be at least 5 characters"),
  }),
});

type FormData = z.infer<typeof schema>;

const NestedForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>User Info</h3>

      <input {...register("user.name")} placeholder="Name" />
      {errors.user?.name && (
        <p style={{ color: "red" }}>{errors.user.name.message}</p>
      )}

      <input {...register("user.email")} placeholder="Email" />
      {errors.user?.email && (
        <p style={{ color: "red" }}>{errors.user.email.message}</p>
      )}

      <h3>Address</h3>

      <input {...register("address.city")} placeholder="City" />
      {errors.address?.city && (
        <p style={{ color: "red" }}>{errors.address.city.message}</p>
      )}

      <input {...register("address.country")} placeholder="Country" />
      {errors.address?.country && (
        <p style={{ color: "red" }}>{errors.address.country.message}</p>
      )}

      <input {...register("address.zip")} placeholder="ZIP Code" />
      {errors.address?.zip && (
        <p style={{ color: "red" }}>{errors.address.zip.message}</p>
      )}

      <button type="submit">Submit</button>
    </form>
  );
};

export default NestedForm;