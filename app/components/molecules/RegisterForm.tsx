'use client';

import React, { useState } from 'react';
import { Button, Input } from '@/app/components/atoms';
import { registerSchema, type RegisterFormData } from '@/dto/register.dto';
import { LockIcon, User } from 'lucide-react';

export interface RegisterFormProps {
  onSubmit: (payload: FormData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  isLoading = false,
  error,
  className = '',
}) => {
  const [formData, setFormData] = useState<RegisterFormData>({
    email: '',
    name: '',
    phone: '',
    nik: '',
    address: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterFormData, string>>
  >({});

  const handleChange = (field: keyof RegisterFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof RegisterFormData, string>> =
        {};
      result.error.issues.forEach(err => {
        if (err.path[0]) {
          formattedErrors[err.path[0] as keyof RegisterFormData] = err.message;
        }
      });
      setErrors(formattedErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleReset = () => {
    setFormData({
      email: '',
      name: '',
      phone: '',
      nik: '',
      address: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
  };

  return (
    <form
      action={async formData => {
        // client-side validation before server action runs
        if (!validate()) return;

        // submit to server action
        await onSubmit(formData);
      }}
      className={`space-y-6 ${className}`}
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center gap-1.5">
          <User />
          <p className="font-bold">General Informations</p>
        </div>
        <Input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={e => handleChange('email', e.target.value)}
          error={errors.email}
          fullWidth
          disabled={isLoading}
          autoComplete="email"
        />

        <Input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={e => handleChange('name', e.target.value)}
          error={errors.name}
          fullWidth
          disabled={isLoading}
          autoComplete="name"
        />

        <Input
          type="number"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={e => handleChange('phone', e.target.value)}
          error={errors.phone}
          fullWidth
          disabled={isLoading}
          autoComplete="tel"
        />

        <Input
          type="number"
          name="nik"
          placeholder="Enter your 16-digit NIK"
          value={formData.nik}
          onChange={e => handleChange('nik', e.target.value)}
          error={errors.nik}
          fullWidth
          disabled={isLoading}
        />

        <Input
          type="text"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={e => handleChange('address', e.target.value)}
          error={errors.address}
          fullWidth
          disabled={isLoading}
          autoComplete="street-address"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-1.5">
          <LockIcon />
          <p className="font-bold">Password Informations</p>
        </div>
        <Input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={e => handleChange('password', e.target.value)}
          error={errors.password}
          fullWidth
          disabled={isLoading}
          autoComplete="new-password"
        />

        <Input
          type="password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={e => handleChange('confirmPassword', e.target.value)}
          error={errors.confirmPassword}
          fullWidth
          disabled={isLoading}
          autoComplete="new-password"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          isLoading={isLoading}
          disabled={isLoading}
          className="font-bold"
        >
          {isLoading ? 'REGISTERING...' : 'REGISTER'}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          fullWidth
          onClick={handleReset}
          disabled={isLoading}
          className="font-bold"
        >
          RESET
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;
