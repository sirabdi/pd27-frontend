'use server';

import { redirect } from 'next/navigation';
import { API_URL } from '@/constants/api';
import { getErrorMessage } from '@/common/util/errors';
import { FormResponse } from '@/common/interface/form-response.interface';

export default async function verificationEmail(
  _prevState: FormResponse,
  formData: FormData
) {
  const payload = Object.fromEntries(formData);

  const res = await fetch(`${API_URL}/auth/verify-account`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    return { error: getErrorMessage(data) };
  }

  redirect('/login');
}
