'use server';

import { jwtDecode } from 'jwt-decode';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { API_URL } from '@/constants/api';
import { getErrorMessage } from '@/common/util/errors';
import { FormResponse } from '@/common/interface/form-response.interface';
import { AUTH_COOKIES } from '@/lib/cookies';

export default async function login(
  _prevState: FormResponse,
  formData: FormData
) {
  const payload = Object.fromEntries(formData);

  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    return { error: getErrorMessage(data) };
  }

  await setAuthCookie(res);
  redirect('/');
}

async function setAuthCookie(response: Response) {
  const raw = response.headers.get('Set-Cookie');
  if (!raw) return;

  const token = raw.split(';')[0].split('=')[1];
  const decoded = jwtDecode<{ exp: number }>(token);

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIES, token, {
    secure: true,
    httpOnly: true,
    expires: new Date(decoded.exp * 1000),
    path: '/',
  });
}
