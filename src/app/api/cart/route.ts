import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getSessionUser();
    const sessionId = request.cookies.get('cf_cart_session')?.value || 'guest-session';

    const cart = await prisma.cart.findFirst({
      where: session ? { userId: session.id } : { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                farmer: { select: { farmName: true, slug: true, locationState: true } },
                images: { where: { isPrimary: true } },
              },
            },
            variant: true,
          },
        },
      },
    });

    if (!cart) {
      return NextResponse.json({ cart: null, items: [], subtotal: 0, total: 0 });
    }

    const items = cart.items.map((item) => {
      const unitPrice = item.variant ? (item.variant.discountPrice || item.variant.price) : (item.product.discountPrice || item.product.price);
      const itemTotal = unitPrice * item.quantity;
      return {
        id: item.id,
        productId: item.productId,
        variantId: item.variantId,
        productName: item.product.name,
        productSlug: item.product.slug,
        unit: item.variant ? item.variant.variantName : item.product.unit,
        image: item.product.images[0]?.url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
        farmName: item.product.farmer.farmName,
        farmerSlug: item.product.farmer.slug,
        quantity: item.quantity,
        stockAvailable: item.variant ? item.variant.stockQuantity : item.product.stockQuantity,
        unitPrice,
        totalPrice: itemTotal,
      };
    });

    const subtotal = items.reduce((acc, i) => acc + i.totalPrice, 0);
    const shippingFee = subtotal > 1000 || subtotal === 0 ? 0 : 75;
    const total = subtotal + shippingFee;

    return NextResponse.json({
      cartId: cart.id,
      items,
      subtotal,
      shippingFee,
      total,
    });
  } catch (error) {
    console.error('Cart GET Error:', error);
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSessionUser();
    let sessionId = request.cookies.get('cf_cart_session')?.value;
    if (!sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }

    const body = await request.json();
    const { productId, variantId, quantity = 1 } = body;

    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    let availableStock = product.stockQuantity;
    if (variantId) {
      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant) {
        return NextResponse.json({ error: 'Variant not found' }, { status: 404 });
      }
      availableStock = variant.stockQuantity;
    }

    if (availableStock < quantity) {
      return NextResponse.json({ error: `Only ${availableStock} units available in stock.` }, { status: 400 });
    }

    let cart = await prisma.cart.findFirst({
      where: session ? { userId: session.id } : { sessionId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: session ? { userId: session.id } : { sessionId },
      });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
        variantId: variantId || null,
      },
    });

    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      if (newQty > availableStock) {
        return NextResponse.json({ error: `Cannot add more. Max available stock is ${availableStock}.` }, { status: 400 });
      }

      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQty },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          variantId: variantId || null,
          quantity,
        },
      });
    }

    const response = NextResponse.json({ success: true });
    if (!session && !request.cookies.has('cf_cart_session')) {
      response.cookies.set('cf_cart_session', sessionId, {
        httpOnly: true,
        path: '/',
        maxAge: 30 * 24 * 60 * 60,
      });
    }

    return response;
  } catch (error) {
    console.error('Cart POST Error:', error);
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const itemId = searchParams.get('itemId');

    if (!itemId) {
      return NextResponse.json({ error: 'Item ID is required' }, { status: 400 });
    }

    await prisma.cartItem.delete({
      where: { id: itemId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Cart DELETE Error:', error);
    return NextResponse.json({ error: 'Failed to remove cart item' }, { status: 500 });
  }
}
