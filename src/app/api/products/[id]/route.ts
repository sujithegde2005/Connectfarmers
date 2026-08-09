import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const product = await prisma.product.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { fullName: true, email: true, phone: true } },
          },
        },
        images: { orderBy: { sortOrder: 'asc' } },
        variants: true,
        reviews: {
          where: { isApproved: true },
          include: {
            user: { select: { fullName: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const totalRating = product.reviews.reduce((acc, r) => acc + r.rating, 0);
    const avgRating = product.reviews.length > 0 ? Number((totalRating / product.reviews.length).toFixed(1)) : 4.9;

    return NextResponse.json({
      product: {
        ...product,
        rating: avgRating,
        reviewCount: product.reviews.length,
      },
    });
  } catch (error) {
    console.error('Single Product API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session || (session.role !== 'FARMER' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (session.role === 'FARMER' && existing.farmerId !== session.farmerProfileId) {
      return NextResponse.json({ error: 'Unauthorized to edit this product' }, { status: 403 });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: body.name !== undefined ? body.name : existing.name,
        price: body.price !== undefined ? parseFloat(body.price) : existing.price,
        discountPrice: body.discountPrice !== undefined ? (body.discountPrice ? parseFloat(body.discountPrice) : null) : existing.discountPrice,
        unit: body.unit !== undefined ? body.unit : existing.unit,
        stockQuantity: body.stockQuantity !== undefined ? parseInt(body.stockQuantity, 10) : existing.stockQuantity,
        description: body.description !== undefined ? body.description : existing.description,
        isOrganic: body.isOrganic !== undefined ? Boolean(body.isOrganic) : existing.isOrganic,
        status: body.status !== undefined ? body.status : existing.status,
      },
      include: {
        images: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (error) {
    console.error('Update Product API Error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session || (session.role !== 'FARMER' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (session.role === 'FARMER' && existing.farmerId !== session.farmerProfileId) {
      return NextResponse.json({ error: 'Unauthorized to delete this product' }, { status: 403 });
    }

    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Product API Error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
