'use client';

// import { createContext, useContext } from 'react';

// export const AuthContext = createContext<boolean>(false);

// export function useAuth() {
//   const context = useContext(AuthContext);
//   return context;
// }

import { createContext, useContext } from 'react';

import { AuthStep } from '@/types';

export interface AuthContextType {
  authenticated: boolean;
  step: AuthStep;
  setStep: (step: AuthStep) => void;
}

// Default = null so we can detect if Provider is missing
export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside <Providers />');
  }

  return context;
}
