import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  skills: z
    .array(
      z.object({
        name: z.string().min(2, "Skill must be at least 2 characters"),
      })
    )
    .min(1, "At least one skill is required"),
});

type FormData = z.infer<typeof schema>;

const SkillsForm = () => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { skills: [{ name: "" }] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "skills" });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Skills</h3>
      {fields.map((field, index) => (
        <div key={field.id}>
          <input {...register(`skills.${index}.name`)} placeholder="Enter skill" />
          {errors.skills?.[index]?.name && (
            <p style={{ color: "red" }}>{errors.skills[index]?.name?.message}</p>
          )}
          <button type="button" onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
      {errors.skills && typeof errors.skills.message === "string" && (
        <p style={{ color: "red" }}>{errors.skills.message}</p>
      )}
      <button type="button" onClick={() => append({ name: "" })}>Add Skill</button>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default SkillsForm;