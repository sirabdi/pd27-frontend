'use client';

import { useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { AuthStep } from '@/types';

interface ProviderProps {
  children: React.ReactNode;
  authenticated: boolean;
}

export default function Providers({ children, authenticated }: ProviderProps) {
  const [step, setStep] = useState(AuthStep.REGISTER);

  return (
    <AuthContext.Provider
      value={{
        authenticated,
        setStep,
        step,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
