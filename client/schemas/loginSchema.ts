import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(3, "Username is required"),
  password: z.string().min(3, "password must be at least 3 characters long"),
});

export type loginSchemaType = z.infer<typeof loginSchema>;
