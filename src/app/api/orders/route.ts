import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';
import { generateOrderNumber } from '@/lib/utils';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let where: any = {};

    if (session.role === 'CUSTOMER') {
      where.userId = session.id;
    } else if (session.role === 'FARMER' && session.farmerProfileId) {
      where.items = {
        some: { farmerId: session.farmerProfileId },
      };
    }

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        shippingAddress: true,
        items: {
          include: {
            product: { select: { name: true, slug: true, images: { where: { isPrimary: true } } } },
            variant: true,
          },
        },
        payments: true,
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Orders GET Error:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Must be logged in to place an order' }, { status: 401 });
    }

    const body = await request.json();
    const { shippingAddress, paymentMethod = 'RAZORPAY', notes } = body;

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city || !shippingAddress.state || !shippingAddress.pincode) {
      return NextResponse.json({ error: 'Valid shipping address is required' }, { status: 400 });
    }

    const cart = await prisma.cart.findFirst({
      where: { userId: session.id },
      include: {
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty' }, { status: 400 });
    }

    let subtotal = 0;
    const orderItemsData: any[] = [];

    for (const item of cart.items) {
      const stock = item.variant ? item.variant.stockQuantity : item.product.stockQuantity;
      if (stock < item.quantity) {
        return NextResponse.json({ error: `Insufficient stock for product ${item.product.name}. Available: ${stock}` }, { status: 400 });
      }

      const unitPrice = item.variant ? (item.variant.discountPrice || item.variant.price) : (item.product.discountPrice || item.product.price);
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;

      orderItemsData.push({
        productId: item.productId,
        variantId: item.variantId,
        farmerId: item.product.farmerId,
        unitPrice,
        quantity: item.quantity,
        totalPrice,
        status: 'PENDING',
      });
    }

    const shippingFee = subtotal > 1000 ? 0 : 75;
    const totalAmount = subtotal + shippingFee;

    const savedAddress = await prisma.address.create({
      data: {
        userId: session.id,
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone || '9876543210',
        street: shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        pincode: shippingAddress.pincode,
        country: 'India',
      },
    });

    const orderNumber = generateOrderNumber();

    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId: session.id,
          shippingAddressId: savedAddress.id,
          billingAddressId: savedAddress.id,
          subtotal,
          shippingFee,
          totalAmount,
          status: 'PENDING',
          notes: notes || null,
          items: {
            create: orderItemsData,
          },
          payments: {
            create: {
              paymentMethod: paymentMethod === 'COD' ? 'COD' : 'RAZORPAY',
              amount: totalAmount,
              status: 'PENDING',
            },
          },
        },
        include: {
          items: true,
          payments: true,
        },
      });

      for (const item of cart.items) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
        }
      }

      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      });

      return newOrder;
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}
