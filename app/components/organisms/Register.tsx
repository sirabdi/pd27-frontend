'use client';

import Link from 'next/link';
import { RegisterForm, VerificationEmailForm } from '../molecules';
import { useActionState, useEffect } from 'react';
import { AuthStep } from '@/types';
import register from '@/hooks/useRegister';
import { useAuth } from '@/context/AuthContext';

export default function Register() {
  const { step, setStep } = useAuth();

  const [state, formAction, isPending] = useActionState(register, {
    error: '',
    email: '',
    trigger: 0,
  });

  useEffect(() => {
    if (state.trigger > 0) {
      setStep(AuthStep.VERIFY_EMAIL);
    }
  }, [state.trigger]);

  return (
    <div className="p-4 rounded border flex flex-col gap-3 w-full md:w-2/4 lg:w-2/6 mx-4 md:mx-auto">
      {step === AuthStep.REGISTER && (
        <>
          <RegisterForm
            onSubmit={formAction}
            error={state.error}
            isLoading={isPending}
          />
          <p className="text-center text-sm">
            Already have account?{' '}
            <Link href="/login">
              <b>Login here</b>
            </Link>
          </p>
        </>
      )}

      {step === AuthStep.VERIFY_EMAIL && (
        <>
          <VerificationEmailForm
            email={state.email}
            onSubmit={() => {}}
            onResendCode={() => {}}
          />
        </>
      )}
    </div>
  );
}
