import { z } from "zod";
export const registerSchema = z
  .object({
    username: z.string().min(3, "Username is required"),
    password: z.string().min(3, "Password must be at least 3 characters long"),
    confirmPassword: z
      .string()
      .min(3, "Confirm password must be at least 3 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type registerSchemaType = z.infer<typeof registerSchema>;
