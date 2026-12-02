import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const session = await prisma.healthEduSession.create({
            data: {
                clinicName: body.clinicName,
                sessionDate: new Date(body.sessionDate),
                orgName: body.orgName,
                recordNo: body.recordNo,
                dateStr: body.dateStr,
                township: body.township,
                customVillageName: body.customVillageName,
                sessionTopic: JSON.stringify(body.sessionTopic || []),
                topicOther: body.topicOther,
                maleUnder15: body.maleUnder15 || 0,
                femaleUnder15: body.femaleUnder15 || 0,
                maleOver15: body.maleOver15 || 0,
                femaleOver15: body.femaleOver15 || 0,
                totalMale: body.totalMale || 0,
                totalFemale: body.totalFemale || 0,
                grandTotal: body.grandTotal || 0,
                attendees: JSON.stringify(body.attendees || []),
                notes: body.notes,
                reporterName: body.reporterName,
                projectId: body.projectId,
                orgId: body.orgId,
            },
        });

        return NextResponse.json(session, { status: 201 });
    } catch (error) {
        console.error('Error creating health edu session:', error);
        return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const dateFrom = searchParams.get('dateFrom');
        const dateTo = searchParams.get('dateTo');

        const where: any = {};
        if (dateFrom || dateTo) {
            where.sessionDate = {};
            if (dateFrom) where.sessionDate.gte = new Date(dateFrom);
            if (dateTo) where.sessionDate.lte = new Date(dateTo);
        }

        const sessions = await prisma.healthEduSession.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });

        // Resolve village codes to names
        const villageCodes = Array.from(new Set(sessions.map(s => s.township).filter(Boolean))) as string[];
        const villages = villageCodes.length > 0
            ? await prisma.village.findMany({ where: { villageCode: { in: villageCodes } }, select: { villageCode: true, villageName: true } })
            : [];
        const villageMap = Object.fromEntries(villages.map(v => [v.villageCode, v.villageName]));

        const result = sessions.map(s => ({
            ...s,
            villageName: s.township === 'OTH-001-VIL-001' && s.customVillageName
                ? s.customVillageName
                : s.township ? (villageMap[s.township] ?? s.township) : null,
        }));

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching health edu sessions:', error);
        return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
    }
}
