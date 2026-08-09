import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, createSessionCookie } from '@/lib/auth';
import { logger } from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: {
        farmerProfile: true,
      },
    });

    if (!user) {
      logger.warn('Failed login attempt - User not found', { email });
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      logger.warn('Failed login attempt - Invalid password', { email });
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    await createSessionCookie({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      farmerProfileId: user.farmerProfile?.id || null,
    });

    logger.info('User logged in successfully', { userId: user.id, role: user.role });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        farmerProfile: user.farmerProfile,
      },
    });
  } catch (error) {
    logger.error('Login API Error', { error });
    return NextResponse.json({ error: 'An error occurred during login' }, { status: 500 });
  }
}
