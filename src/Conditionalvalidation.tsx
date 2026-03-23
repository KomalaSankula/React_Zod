import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.discriminatedUnion("employmentType", [
  z.object({
    employmentType: z.literal("full-time"),
    salary: z
      .number({ invalid_type_error: "Salary is required" })
      .min(1, "Salary must be > 0"),
  }),
  z.object({
    employmentType: z.literal("contract"),
    hourlyRate: z
      .number({ invalid_type_error: "Hourly rate is required" })
      .min(1, "Rate must be > 0"),
  }),
  z.object({
    employmentType: z.literal("part-time"),
  }),
]);

type FormData = z.infer<typeof schema>;

const JobTypeForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const type = watch("employmentType");

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <select {...register("employmentType")}>
        <option value="">Select Type</option>
        <option value="full-time">Full Time</option>
        <option value="part-time">Part Time</option>
        <option value="contract">Contract</option>
      </select>

      {type === "full-time" && (
        <div>
          <input
            type="number"
            placeholder="Salary"
            {...register("salary", { valueAsNumber: true })}
          />
          {errors.salary && <p style={{ color: "red" }}>{errors.salary.message}</p>}
        </div>
      )}

      {type === "contract" && (
        <div>
          <input
            type="number"
            placeholder="Hourly Rate"
            {...register("hourlyRate", { valueAsNumber: true })}
          />
          {errors.hourlyRate && <p style={{ color: "red" }}>{errors.hourlyRate.message}</p>}
        </div>
      )}

      <button type="submit">Submit</button>
    </form>
  );
};

export default JobTypeForm;