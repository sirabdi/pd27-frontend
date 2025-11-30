'use client';

import React, { useState } from 'react';
import { Button, Input, Checkbox } from '@/app/components/atoms';
import { loginSchema, type LoginFormData } from '@/dto/auth.dto';

export interface LoginFormProps {
  onSubmit: (payload: FormData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  isLoading = false,
  error,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormData, string>>
  >({});

  const validate = (): boolean => {
    const result = loginSchema.safeParse({
      email,
      password,
      rememberMe,
    });

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof LoginFormData, string>> = {};
      result.error.issues.forEach(err => {
        if (err.path[0]) {
          formattedErrors[err.path[0] as keyof LoginFormData] = err.message;
        }
      });
      setErrors(formattedErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  return (
    <form
      action={async formData => {
        // client-side validation before server action runs
        if (!validate()) return;

        // submit to server action
        await onSubmit(formData);
      }}
      className={`space-y-4 ${className}`}
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <Input
        name="email"
        fullWidth
        type="text"
        value={email}
        disabled={isLoading}
        autoComplete="email"
        error={errors.email}
        placeholder="Enter your email"
        onChange={e => setEmail(e.target.value)}
      />

      <Input
        name="password"
        fullWidth
        type="password"
        value={password}
        disabled={isLoading}
        error={errors.password}
        autoComplete="current-password"
        placeholder="Enter your password"
        onChange={e => setPassword(e.target.value)}
      />

      <Checkbox
        label="Remember me"
        checked={rememberMe}
        disabled={isLoading}
        labelClassName="text-white"
        onCheckedChange={checked => setRememberMe(!!checked)}
      />

      <Button
        size="sm"
        fullWidth
        type="submit"
        variant="primary"
        disabled={isLoading}
        isLoading={isLoading}
        className="font-bold"
      >
        {isLoading ? 'LOGGING IN...' : 'LOGIN'}
      </Button>
    </form>
  );
};

export default LoginForm;
