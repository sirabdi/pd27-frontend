'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { Button } from '@/app/components/atoms';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/app/components/atoms/InputOTP';
import { ArrowLeftCircleIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { AuthStep } from '@/types';

export interface VerificationEmailFormProps {
  onSubmit: (code: string) => void | Promise<void>;
  onResendCode: (payload: FormData) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
  email?: string;
  className?: string;
}

const VerificationEmailForm: React.FC<VerificationEmailFormProps> = ({
  onSubmit,
  onResendCode,
  isLoading = false,
  error,
  email,
  className = '',
}) => {
  const { setStep } = useAuth();
  const [isPending, startTransition] = useTransition();

  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length === 6) {
      await onSubmit(code);
    }
  };

  const handleResend = async () => {
    if (canResend && !isLoading && !isPending) {
      setCanResend(false);
      setCountdown(60);
      setCode('');

      const formData = new FormData();
      if (email) {
        formData.append('email', email);
      }
      startTransition(() => {
        onResendCode(formData);
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div className="text-center space-y-2">
        <div className="flex items-center">
          <ArrowLeftCircleIcon
            className="cursor-pointer"
            onClick={() => setStep(AuthStep.REGISTER)}
          />
          <h2 className="absolute left-1/2 transform -translate-x-1/2  text-2xl font-bold text-white">
            Verify Your Email
          </h2>
        </div>
        <p className="text-sm text-white">
          We've sent a verification code to
          {email && <span className="font-medium block">{email}</span>}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-col items-center space-y-2">
          <label htmlFor="otp-input" className="text-sm font-medium text-white">
            Enter 6-digit code
          </label>
          <InputOTP
            maxLength={6}
            value={code}
            onChange={value => setCode(value)}
            disabled={isLoading}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <div className="text-center text-sm">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              disabled={isLoading || isPending}
              className="text-blue-400 hover:text-blue-600 cursor-pointer font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Resend Code
            </button>
          ) : (
            <p className="text-white">
              Resend code in{' '}
              <span className="font-medium text-white">{countdown}s</span>
            </p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        isLoading={isLoading}
        disabled={isLoading || code.length !== 6}
      >
        {isLoading ? 'Verifying...' : 'Verify Email'}
      </Button>
    </form>
  );
};

export default VerificationEmailForm;
