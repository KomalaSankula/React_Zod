import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod Schema
const schema = z.object({
  skills: z
    .array(z.string())
    .min(2, "Select at least 2 skills"),
});

type FormData = z.infer<typeof schema>;

const SkillsCheckboxForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      skills: [],
    },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Form Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Select Skills</h3>

      <label>
        <input type="checkbox" value="React" {...register("skills")} />
        React
      </label>

      <label>
        <input type="checkbox" value="Vue" {...register("skills")} />
        Vue
      </label>

      <label>
        <input type="checkbox" value="Angular" {...register("skills")} />
        Angular
      </label>

      <label>
        <input type="checkbox" value="Node" {...register("skills")} />
        Node
      </label>

      {errors.skills && (
        <p style={{ color: "red" }}>{errors.skills.message}</p>
      )}

      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default SkillsCheckboxForm;