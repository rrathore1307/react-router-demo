"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schema/schema";
import type { RegisterFormData } from "../schema/schema";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      skills: [""],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "skills",
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      console.log("Valid Data:", data);

      // Simulate server error
      if (data.email === "test@test.com") {
        setError("email", {
          type: "server",
          message: "Email already exists",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <input {...register("name")} placeholder="Name" />
      <p>{errors.name?.message}</p>

      <input {...register("email")} placeholder="Email" />
      <p>{errors.email?.message}</p>

      <input type="password" {...register("password")} placeholder="Password" />
      <p>{errors.password?.message}</p>

      <input type="password" {...register("confirmPassword")} placeholder="Confirm Password" />
      <p>{errors.confirmPassword?.message}</p>

      <input
        type="number"
        {...register("age", { valueAsNumber: true })}
        placeholder="Age"
      />
      <p>{errors.age?.message}</p>

      <select {...register("role")}>
        <option value="">Select Role</option>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <p>{errors.role?.message}</p>

      <input {...register("address.city")} placeholder="City" />
      <p>{errors.address?.city?.message}</p>

      <input {...register("address.zip")} placeholder="ZIP" />
      <p>{errors.address?.zip?.message}</p>

      <div>
        <h4>Skills</h4>
        {fields.map((field, index) => (
          <div key={field.id}>
            <input {...register(`skills.${index}`)} />
            <button type="button" onClick={() => remove(index)}>
              Remove
            </button>
            <p>{errors.skills?.[index]?.message}</p>
          </div>
        ))}
        <button type="button" onClick={() => append("")}>
          Add Skill
        </button>
        <p>{errors.skills?.message}</p>
      </div>

      <label>
        <input type="checkbox" {...register("acceptTerms")} />
        Accept Terms
      </label>
      <p>{errors.acceptTerms?.message}</p>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}