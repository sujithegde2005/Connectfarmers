import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { action, reason } = body;

    const farmer = await prisma.farmerProfile.findUnique({ where: { id } });
    if (!farmer) {
      return NextResponse.json({ error: 'Farmer profile not found' }, { status: 404 });
    }

    const updated = await prisma.farmerProfile.update({
      where: { id },
      data: {
        status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED',
        rejectionReason: action === 'REJECT' ? reason : null,
      },
    });

    return NextResponse.json({ success: true, farmer: updated });
  } catch (error) {
    console.error('Farmer Approval Error:', error);
    return NextResponse.json({ error: 'Failed to update farmer approval status' }, { status: 500 });
  }
}
