import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const farmer = await prisma.farmerProfile.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        user: { select: { fullName: true, email: true, phone: true } },
        documents: { where: { isVerified: true } },
        products: {
          where: { status: 'APPROVED' },
          include: {
            category: { select: { name: true, slug: true } },
            images: { orderBy: { sortOrder: 'asc' } },
            variants: true,
            reviews: { select: { rating: true } },
          },
        },
      },
    });

    if (!farmer) {
      return NextResponse.json({ error: 'Farmer profile not found' }, { status: 404 });
    }

    let parsedImages: string[] = [];
    try {
      parsedImages = typeof farmer.farmImages === 'string' ? JSON.parse(farmer.farmImages) : farmer.farmImages;
    } catch {
      parsedImages = [];
    }

    const formattedProducts = farmer.products.map((prod) => {
      const totalRating = prod.reviews.reduce((acc, r) => acc + r.rating, 0);
      const avgRating = prod.reviews.length > 0 ? Number((totalRating / prod.reviews.length).toFixed(1)) : 4.9;
      return {
        ...prod,
        rating: avgRating,
        reviewCount: prod.reviews.length,
      };
    });

    return NextResponse.json({
      farmer: {
        ...farmer,
        farmImages: parsedImages,
        products: formattedProducts,
      },
    });
  } catch (error) {
    console.error('Farmer Profile API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch farmer profile' }, { status: 500 });
  }
}
