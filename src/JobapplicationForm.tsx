import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod Schema
const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email"),

  experience: z
    .number({ invalid_type_error: "Experience must be a number" })
    .min(0, "Min 0 years")
    .max(20, "Max 20 years"),

  resume: z
    .any()
    .refine((file) => file?.length === 1, "Resume is required"),

  portfolio: z
    .string()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: "Enter a valid URL",
    }),
});

type FormData = z.infer<typeof schema>;

const JobForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Application Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input {...register("fullName")} placeholder="Full Name" />
        {errors.fullName && (
          <p style={{ color: "red" }}>{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <input {...register("email")} placeholder="Email" />
        {errors.email && (
          <p style={{ color: "red" }}>{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          type="number"
          {...register("experience", { valueAsNumber: true })}
          placeholder="Experience (years)"
        />
        {errors.experience && (
          <p style={{ color: "red" }}>{errors.experience.message}</p>
        )}
      </div>

      <div>
        <input type="file" {...register("resume")} />
        {errors.resume && (
          <p style={{ color: "red" }}>{errors.resume.message as string}</p>
        )}
      </div>

      <div>
        <input {...register("portfolio")} placeholder="Portfolio URL" />
        {errors.portfolio && (
          <p style={{ color: "red" }}>{errors.portfolio.message}</p>
        )}
      </div>

      <button type="submit">Apply</button>
    </form>
  );
};

export default JobForm;