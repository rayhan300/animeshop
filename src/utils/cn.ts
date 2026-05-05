import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API = '/api';

export async function fetchProducts() {
  try {
    const res = await fetch(API + '/products');
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function createProduct(data: Record<string, unknown>, token: string) {
  const res = await fetch(API + '/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create product');
  return res.json();
}

export async function updateProduct(id: number, data: Record<string, unknown>, token: string) {
  const res = await fetch(API + '/products/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

export async function deleteProduct(id: number, token: string) {
  const res = await fetch(API + '/products/' + id, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token },
  });
  if (!res.ok) throw new Error('Failed to delete product');
  return res.json();
}

export async function loginAdmin(email: string, password: string) {
  const res = await fetch(API + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  return res.json();
}

export async function verifyToken(token: string) {
  const res = await fetch(API + '/auth/verify', {
    headers: { Authorization: 'Bearer ' + token },
  });
  if (!res.ok) throw new Error('Invalid token');
  return res.json();
}

export async function saveOrder(orderData: Record<string, unknown>) {
  try {
    const res = await fetch(API + '/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
