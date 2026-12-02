import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const record = await prisma.vcmMinutes.create({
            data: {
                village: body.village,
                clinicName: body.clinicName,
                township: body.township,
                meetingDate: new Date(body.meetingDate),
                orgName: body.orgName,
                place: body.place,
                maleCount: body.maleCount || 0,
                femaleCount: body.femaleCount || 0,
                totalCount: body.totalCount || 0,
                attendees: JSON.stringify(body.attendees || []),
                discussion: body.discussion,
                decision: body.decision,
                futureWork: body.futureWork,
                publicConsultation: body.publicConsultation,
                projectId: body.projectId,
                orgId: body.orgId,
            },
        });
        return NextResponse.json(record, { status: 201 });
    } catch (error) {
        console.error('Error creating VCM minutes:', error);
        return NextResponse.json({ error: 'Failed to create' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const dateFrom = searchParams.get('dateFrom');
        const dateTo = searchParams.get('dateTo');

        const where: any = {};
        if (dateFrom || dateTo) {
            where.meetingDate = {};
            if (dateFrom) where.meetingDate.gte = new Date(dateFrom);
            if (dateTo) where.meetingDate.lte = new Date(dateTo);
        }

        const records = await prisma.vcmMinutes.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });

        // Resolve village codes to names
        const villageCodes = Array.from(new Set(records.map(r => r.village).filter(Boolean))) as string[];
        const villages = villageCodes.length > 0
            ? await prisma.village.findMany({ where: { villageCode: { in: villageCodes } }, select: { villageCode: true, villageName: true } })
            : [];
        const villageMap = Object.fromEntries(villages.map(v => [v.villageCode, v.villageName]));

        const result = records.map(r => ({
            ...r,
            villageName: r.village ? (villageMap[r.village] ?? r.village) : null,
        }));

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching VCM minutes:', error);
        return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
}
