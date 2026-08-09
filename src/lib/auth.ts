import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

export type Role = 'CUSTOMER' | 'FARMER' | 'ADMIN';

const JWT_SECRET = process.env.JWT_SECRET || 'connectfarmer-fallback-secret-2026';
const COOKIE_NAME = 'cf_session';

export interface UserSessionPayload {
  id: string;
  email: string;
  fullName: string;
  role: Role | string;
  farmerProfileId?: string | null;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: UserSessionPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): UserSessionPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserSessionPayload;
  } catch {
    return null;
  }
}

export async function createSessionCookie(payload: UserSessionPayload) {
  const token = signToken(payload);
  const cookieStore = cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });
}

export async function removeSessionCookie() {
  const cookieStore = cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSessionUser(): Promise<UserSessionPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  return payload;
}

export async function getCurrentUserWithDetails() {
  const session = await getSessionUser();
  if (!session) return null;

  return prisma.user.findUnique({
    where: { id: session.id },
    include: {
      customerProfile: true,
      farmerProfile: true,
    },
  });
}

export async function requireRole(allowedRoles: Role[]) {
  const session = await getSessionUser();
  if (!session || !allowedRoles.includes(session.role as Role)) {
    return null;
  }
  return session;
}
