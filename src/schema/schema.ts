// schema.ts
import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name too long"),

    email: z
      .string()
      .email("Invalid email format"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must include one uppercase letter")
      .regex(/[0-9]/, "Must include one number"),

    confirmPassword: z.string(),

    age: z
      .number({ message: "Age must be a number" })
      .min(18, "Must be 18+"),

    role: z.enum(["user", "admin"], {
      message: "Role is required" 
    }),

    address: z.object({
      city: z.string().min(2, "City required"),
      zip: z.string().length(6, "ZIP must be 6 digits"),
    }),

    skills: z
      .array(z.string().min(2))
      .min(1, "At least one skill required"),

    acceptTerms: z
      .boolean()
      .refine((val) => val === true, {
        message: "You must accept terms",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;