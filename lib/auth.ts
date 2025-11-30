import { cookies } from 'next/headers';
import { AUTH_COOKIES } from './cookies';

export async function authenticated() {
  const cookieStore = await cookies();
  return !!cookieStore.get(AUTH_COOKIES)?.value;
}

export function getAuthToken() {
  // Client-side helper
  if (typeof window === 'undefined') return null;

  const cookieValue = document.cookie
    .split('; ')
    .find(row => row.startsWith(`${AUTH_COOKIES}=`))
    ?.split('=')[1];

  return cookieValue || null;
}

export function setAuthToken(token: string) {
  // Client-side helper
  if (typeof window === 'undefined') return;

  document.cookie = `${AUTH_COOKIES}=${token}; path=/; max-age=86400; SameSite=Lax`;
}

export function removeAuthToken() {
  // Client-side helper
  if (typeof window === 'undefined') return;

  document.cookie = `${AUTH_COOKIES}=; path=/; max-age=0`;
}
