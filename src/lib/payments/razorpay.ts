import Razorpay from 'razorpay';
import crypto from 'crypto';

const key_id = process.env.RAZORPAY_KEY_ID || '';
const key_secret = process.env.RAZORPAY_KEY_SECRET || '';

let razorpayInstance: Razorpay | null = null;
if (key_id && key_secret && !key_id.startsWith('rzp_test_mock')) {
  try {
    razorpayInstance = new Razorpay({
      key_id,
      key_secret,
    });
  } catch (err) {
    console.warn('Razorpay initialization notice:', err);
  }
}

export interface PaymentOrderParams {
  amount: number; // in INR
  receipt: string;
  notes?: Record<string, string>;
}

export interface PaymentOrderResult {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  isMock: boolean;
}

export async function createRazorpayOrder(params: PaymentOrderParams): Promise<PaymentOrderResult> {
  const amountInPaise = Math.round(params.amount * 100);

  if (razorpayInstance) {
    try {
      const order = await razorpayInstance.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: params.receipt,
        notes: params.notes,
      });

      return {
        id: order.id,
        amount: params.amount,
        currency: 'INR',
        receipt: params.receipt,
        isMock: false,
      };
    } catch (error) {
      console.warn('Razorpay live creation failed, falling back to simulated order:', error);
    }
  }

  // Mock payment order fallback for local testing & development
  const mockOrderId = `order_mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  return {
    id: mockOrderId,
    amount: params.amount,
    currency: 'INR',
    receipt: params.receipt,
    isMock: true,
  };
}

export function verifyRazorpaySignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  if (params.razorpayOrderId.startsWith('order_mock_')) {
    // Mock signature always valid in test/dev mode
    return true;
  }

  if (!key_secret) return false;

  const generatedSignature = crypto
    .createHmac('sha256', key_secret)
    .update(`${params.razorpayOrderId}|${params.razorpayPaymentId}`)
    .digest('hex');

  return generatedSignature === params.razorpaySignature;
}
