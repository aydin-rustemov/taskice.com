import { z } from "zod";

export const RegisterSchema = z
  .object({
    full_name: z.string().min(5, "Full name must be at least 5 characters."),
    email: z.string().email("Please enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirm_password: z
      .string()
      .min(8, "Password confirmation must be at least 8 characters."),
  })
  .refine((value) => value.password === value.confirm_password, {
    message: "Mesaj",
    path: ["confirm_password"],
  });

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type LoginScemaType = z.infer<typeof LoginSchema>;

export const ForgotSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export type ForgotScemaType = z.infer<typeof ForgotSchema>;

export const ResetPasswordSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirm_password: z
    .string()
    .min(8, "Password confirmation must be at least 8 characters."),
});

export type ResetPasswordScemaType = z.infer<typeof  ResetPasswordSchema>;
