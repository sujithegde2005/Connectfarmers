import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, createSessionCookie } from '@/lib/auth';
import { slugify } from '@/lib/utils';
import { logger } from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      password,
      fullName,
      phone,
      farmName,
      story,
      farmingPractices,
      farmingType,
      locationState,
      district,
      village,
      fullAddress,
      pincode,
      bankAccountNo,
      bankIfsc,
      bankName,
    } = body;

    if (!email || !password || !fullName || !farmName || !locationState || !district || !fullAddress || !pincode) {
      return NextResponse.json({ error: 'Please fill in all required farmer onboarding fields' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const baseSlug = slugify(farmName);
    let slug = baseSlug;
    let counter = 1;

    while (await prisma.farmerProfile.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        passwordHash,
        fullName: fullName.trim(),
        phone: phone || null,
        role: 'FARMER',
        isVerified: true,
        farmerProfile: {
          create: {
            farmName: farmName.trim(),
            slug,
            story: story || `Welcome to ${farmName}`,
            farmingPractices: farmingPractices || 'Natural & Sustainable Farming',
            farmingType: farmingType || 'Organic',
            locationState,
            district,
            village: village || null,
            fullAddress,
            pincode,
            status: 'PENDING_APPROVAL',
            bankAccountNo: bankAccountNo || null,
            bankIfsc: bankIfsc || null,
            bankName: bankName || null,
          },
        },
      },
      include: {
        farmerProfile: true,
      },
    });

    await createSessionCookie({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: 'FARMER',
      farmerProfileId: user.farmerProfile?.id,
    });

    logger.info('Farmer registered successfully (Pending Approval)', { userId: user.id, farmerId: user.farmerProfile?.id });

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
    logger.error('Farmer Register API Error', { error });
    return NextResponse.json({ error: 'An error occurred during farmer registration' }, { status: 500 });
  }
}
