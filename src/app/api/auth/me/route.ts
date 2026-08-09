import { NextResponse } from 'next/server';
import { getCurrentUserWithDetails } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUserWithDetails();
  if (!user) {
    return NextResponse.json({ user: null });
  }

  const { passwordHash: _, ...safeUser } = user;
  return NextResponse.json({ user: safeUser });
}
