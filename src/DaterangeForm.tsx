import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod Schema
const schema = z
  .object({
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
  })
  .refine(
    (data) => new Date(data.startDate) < new Date(data.endDate),
    {
      message: "Start date must be before end date",
      path: ["endDate"], // show error under endDate
    }
  );

type FormData = z.infer<typeof schema>;

const DateRangeForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Dates Valid ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input type="date" {...register("startDate")} />
        {errors.startDate && (
          <p style={{ color: "red" }}>{errors.startDate.message}</p>
        )}
      </div>

      <div>
        <input type="date" {...register("endDate")} />
        {errors.endDate && (
          <p style={{ color: "red" }}>{errors.endDate.message}</p>
        )}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default DateRangeForm;