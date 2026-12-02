import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const search = url.searchParams.get('from') ?? '';
  try {
    // Use it in your query
    const patient = await prisma.patient.findFirst({
      where: {
        OR: [
          { regId: { contains: search } },
          { regName: { contains: search } },
        ],
      },
    });

    if (!patient) return NextResponse.json([]);

    return NextResponse.json({ success: true, patient });
  } catch (error) {
    console.error('Error to find paitent.', error);
    return NextResponse.json({ error: 'Failed to find patient' });
  }
}
