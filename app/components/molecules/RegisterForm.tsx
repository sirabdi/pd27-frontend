'use client';

import React, { useState } from 'react';
import { Button, Input } from '@/app/components/atoms';
import { registerSchema, type RegisterFormData } from '@/dto/register.dto';

export interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => void | Promise<void>;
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    await onSubmit(formData);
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
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={e => handleChange('email', e.target.value)}
        error={errors.email}
        fullWidth
        disabled={isLoading}
        autoComplete="email"
      />

      <Input
        label="Name"
        type="text"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={e => handleChange('name', e.target.value)}
        error={errors.name}
        fullWidth
        disabled={isLoading}
        autoComplete="name"
      />

      <Input
        label="Phone Number"
        type="number"
        placeholder="Enter your phone number"
        value={formData.phone}
        onChange={e => handleChange('phone', e.target.value)}
        error={errors.phone}
        fullWidth
        disabled={isLoading}
        autoComplete="tel"
      />

      <Input
        label="NIK"
        type="number"
        placeholder="Enter your 16-digit NIK"
        value={formData.nik}
        onChange={e => handleChange('nik', e.target.value)}
        error={errors.nik}
        fullWidth
        disabled={isLoading}
        helperText="16-digit National Identity Number"
      />

      <Input
        label="Address"
        type="text"
        placeholder="Enter your address"
        value={formData.address}
        onChange={e => handleChange('address', e.target.value)}
        error={errors.address}
        fullWidth
        disabled={isLoading}
        autoComplete="street-address"
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={e => handleChange('password', e.target.value)}
        error={errors.password}
        fullWidth
        disabled={isLoading}
        autoComplete="new-password"
        helperText="Minimum 8 characters"
      />

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Re-enter your password"
        value={formData.confirmPassword}
        onChange={e => handleChange('confirmPassword', e.target.value)}
        error={errors.confirmPassword}
        fullWidth
        disabled={isLoading}
        autoComplete="new-password"
      />

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          isLoading={isLoading}
          disabled={isLoading}
        >
          {isLoading ? 'Registering...' : 'Register'}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          fullWidth
          onClick={handleReset}
          disabled={isLoading}
        >
          Reset
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;
