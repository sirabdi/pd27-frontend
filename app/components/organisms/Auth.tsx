'use client';

import login from '@/hooks/useLogin';
import { LoginForm } from '../molecules';
import { useActionState } from 'react';
import Link from 'next/link';

export default function Auth() {
  const [state, formAction, isPending] = useActionState(login, { error: '' });

  return (
    <div className="p-4 rounded border flex flex-col gap-3 w-full md:w-2/4 lg:w-2/6 mx-4 md:mx-auto">
      <LoginForm
        onSubmit={formAction}
        error={state.error}
        isLoading={isPending}
      />
      <p className="text-center text-sm">
        Don't have account?{' '}
        <Link href="/register">
          <b>Register here</b>
        </Link>
      </p>
    </div>
  );
}
