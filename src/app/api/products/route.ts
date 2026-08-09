import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const categorySlug = searchParams.get('category') || '';
    const farmerSlug = searchParams.get('farmer') || '';
    const locationState = searchParams.get('state') || '';
    const organicOnly = searchParams.get('organic') === 'true';
    const featuredOnly = searchParams.get('featured') === 'true';
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const sortBy = searchParams.get('sortBy') || 'newest';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '12', 10);
    const skip = (page - 1) * limit;

    const where: any = {
      status: 'APPROVED',
    };

    if (query) {
      where.OR = [
        { name: { contains: query } },
        { description: { contains: query } },
        { farmer: { farmName: { contains: query } } },
        { farmer: { locationState: { contains: query } } },
        { farmer: { district: { contains: query } } },
      ];
    }

    if (categorySlug) {
      where.category = { slug: categorySlug };
    }

    if (farmerSlug) {
      where.farmer = { slug: farmerSlug };
    }

    if (locationState) {
      where.farmer = { ...where.farmer, locationState: { contains: locationState } };
    }

    if (organicOnly) {
      where.isOrganic = true;
    }

    if (featuredOnly) {
      where.isFeatured = true;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    let orderBy: any = { createdAt: 'desc' };
    if (sortBy === 'price_asc') orderBy = { price: 'asc' };
    if (sortBy === 'price_desc') orderBy = { price: 'desc' };

    const [products, totalCount] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          farmer: { select: { id: true, farmName: true, slug: true, locationState: true, district: true, profileImage: true } },
          images: { orderBy: { sortOrder: 'asc' } },
          variants: true,
          reviews: { select: { rating: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    const formattedProducts = products.map((prod) => {
      const totalRating = prod.reviews.reduce((acc, r) => acc + r.rating, 0);
      const avgRating = prod.reviews.length > 0 ? Number((totalRating / prod.reviews.length).toFixed(1)) : 4.8;
      const reviewCount = prod.reviews.length;
      return {
        ...prod,
        rating: avgRating,
        reviewCount,
      };
    });

    return NextResponse.json({
      products: formattedProducts,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    });
  } catch (error) {
    console.error('Products API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session || (session.role !== 'FARMER' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, categoryId, description, price, discountPrice, unit, stockQuantity, tags, isOrganic, imageUrls, variants } = body;

    if (!name || !categoryId || !price || !unit) {
      return NextResponse.json({ error: 'Missing required product fields' }, { status: 400 });
    }

    let farmerId = session.farmerProfileId;
    if (session.role === 'ADMIN' && body.farmerId) {
      farmerId = body.farmerId;
    }

    if (!farmerId) {
      return NextResponse.json({ error: 'Farmer profile not found for this account' }, { status: 400 });
    }

    const baseSlug = slugify(name);
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.product.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const product = await prisma.product.create({
      data: {
        farmerId,
        categoryId,
        name,
        slug,
        description: description || '',
        price: parseFloat(price),
        discountPrice: discountPrice ? parseFloat(discountPrice) : null,
        unit,
        stockQuantity: parseInt(stockQuantity || '0', 10),
        tags: JSON.stringify(Array.isArray(tags) ? tags : []),
        isOrganic: Boolean(isOrganic),
        status: session.role === 'ADMIN' ? 'APPROVED' : 'PENDING_APPROVAL',
        images: {
          create: (imageUrls || ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80']).map((url: string, index: number) => ({
            url,
            isPrimary: index === 0,
            sortOrder: index,
          })),
        },
        variants: {
          create: (variants || []).map((v: any) => ({
            variantName: v.variantName,
            price: parseFloat(v.price),
            discountPrice: v.discountPrice ? parseFloat(v.discountPrice) : null,
            stockQuantity: parseInt(v.stockQuantity || '0', 10),
            sku: `${slug}-${slugify(v.variantName)}`,
          })),
        },
      },
      include: {
        images: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error('Create Product API Error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
