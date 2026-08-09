import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get('state');
    const district = searchParams.get('district');
    const query = searchParams.get('q');

    const where: any = {
      status: 'APPROVED',
    };

    if (state) where.locationState = { contains: state };
    if (district) where.district = { contains: district };
    if (query) {
      where.OR = [
        { farmName: { contains: query } },
        { story: { contains: query } },
        { farmingPractices: { contains: query } },
        { user: { fullName: { contains: query } } },
      ];
    }

    const farmers = await prisma.farmerProfile.findMany({
      where,
      orderBy: { joinedAt: 'desc' },
      include: {
        user: { select: { fullName: true } },
        _count: {
          select: { products: true },
        },
      },
    });

    const formattedFarmers = farmers.map((f) => {
      let parsedImages: string[] = [];
      try {
        parsedImages = typeof f.farmImages === 'string' ? JSON.parse(f.farmImages) : f.farmImages;
      } catch {
        parsedImages = [];
      }
      return {
        ...f,
        farmImages: parsedImages,
      };
    });

    return NextResponse.json({ farmers: formattedFarmers });
  } catch (error) {
    console.error('Farmers Directory API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch farmers' }, { status: 500 });
  }
}
