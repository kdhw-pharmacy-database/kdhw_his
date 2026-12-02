import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const register = await prisma.vhcRegister.create({
            data: {
                clinicName: body.clinicName,
                registerDate: new Date(body.registerDate),
                village: body.village,
                place: body.place,
                maleCount: body.maleCount || 0,
                femaleCount: body.femaleCount || 0,
                totalCount: body.totalCount || 0,
                members: JSON.stringify(body.members || []),
                projectId: body.projectId,
                orgId: body.orgId,
            },
        });

        return NextResponse.json(register, { status: 201 });
    } catch (error) {
        console.error('Error creating VHC register:', error);
        return NextResponse.json({ error: 'Failed to create register' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const dateFrom = searchParams.get('dateFrom');
        const dateTo = searchParams.get('dateTo');

        const where: any = {};
        if (dateFrom || dateTo) {
            where.registerDate = {};
            if (dateFrom) where.registerDate.gte = new Date(dateFrom);
            if (dateTo) where.registerDate.lte = new Date(dateTo);
        }

        const registers = await prisma.vhcRegister.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });

        // Resolve village codes to names
        const villageCodes = Array.from(new Set(registers.map(r => r.village).filter(Boolean))) as string[];
        const villages = villageCodes.length > 0
            ? await prisma.village.findMany({ where: { villageCode: { in: villageCodes } }, select: { villageCode: true, villageName: true } })
            : [];
        const villageMap = Object.fromEntries(villages.map(v => [v.villageCode, v.villageName]));

        const result = registers.map(r => ({
            ...r,
            villageName: r.village ? (villageMap[r.village] ?? r.village) : null,
        }));

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching VHC registers:', error);
        return NextResponse.json({ error: 'Failed to fetch registers' }, { status: 500 });
    }
}
