import { z } from 'zod';

// Login Schema
export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  // rememberMe: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
