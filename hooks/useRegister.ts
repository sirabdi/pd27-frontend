'use server';

import { API_URL } from '@/constants/api';
import { getErrorMessage } from '@/common/util/errors';
import { RegisterFormResponse } from '@/common/interface/register-form-response.interface';

export default async function register(
  prevState: RegisterFormResponse,
  formData: FormData
) {
  const payload = Object.fromEntries(formData);
  const email = payload.email as string;

  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    return {
      error: getErrorMessage(data),
      email,
      trigger: prevState.trigger,
    };
  }

  return {
    error: '',
    email,
    trigger: prevState.trigger + 1,
  };
}
