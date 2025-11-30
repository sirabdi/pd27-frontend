import { z } from 'zod';

// Register Schema
export const registerSchema = z
  .object({
    email: z.string().min(1, 'Email is required').email('Invalid email format'),
    name: z.string().min(1, 'Name is required'),
    phone: z
      .string()
      .min(1, 'Phone number is required')
      .regex(/^\d+$/, 'Phone number must contain only digits'),
    nik: z
      .string()
      .min(1, 'NIK is required')
      .regex(/^\d+$/, 'NIK must contain only digits')
      .length(16, 'NIK must be 16 digits'),
    address: z.string().min(1, 'Address is required'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
