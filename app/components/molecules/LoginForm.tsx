'use client';

import React, { useState } from 'react';
import { Button, Input, Checkbox } from '@/app/components/atoms';
import { loginSchema, type LoginFormData } from '@/dto/auth.dto';

export interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void | Promise<void>;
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
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormData, string>>
  >({});

  const validate = (): boolean => {
    const result = loginSchema.safeParse({
      username,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    await onSubmit({ username, password, rememberMe });
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <Input
        label="Username"
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        error={errors.username}
        fullWidth
        disabled={isLoading}
        autoComplete="username"
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        error={errors.password}
        fullWidth
        disabled={isLoading}
        autoComplete="current-password"
      />

      <Checkbox
        label="Remember me"
        checked={rememberMe}
        onChange={e => setRememberMe(e.target.checked)}
        disabled={isLoading}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        isLoading={isLoading}
        disabled={isLoading}
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;
