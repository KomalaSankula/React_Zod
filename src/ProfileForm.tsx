import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\d{10}$/.test(val), {
      message: "Phone must be exactly 10 digits",
    }),
  website: z
    .string()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: "Enter a valid URL",
    }),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const ProfileForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = (data: ProfileFormData) => {
    alert("Profile Saved ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input type="text" placeholder="First Name" {...register("firstName")} />
        {errors.firstName && <p style={{ color: "red" }}>{errors.firstName.message}</p>}
      </div>

      <div>
        <input type="text" placeholder="Last Name" {...register("lastName")} />
        {errors.lastName && <p style={{ color: "red" }}>{errors.lastName.message}</p>}
      </div>

      <div>
        <input type="text" placeholder="Phone (optional)" {...register("phone")} />
        {errors.phone && <p style={{ color: "red" }}>{errors.phone.message}</p>}
      </div>

      <div>
        <input type="text" placeholder="Website (optional)" {...register("website")} />
        {errors.website && <p style={{ color: "red" }}>{errors.website.message}</p>}
      </div>

      <button type="submit">Save</button>
    </form>
  );
};

export default ProfileForm;