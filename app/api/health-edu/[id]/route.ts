import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const session = await prisma.healthEduSession.findUnique({ where: { id: Number(id) } });
        if (!session) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        // Resolve village name
        let villageName = session.township;
        if (session.township === 'OTH-001-VIL-001' && session.customVillageName) {
            villageName = session.customVillageName;
        } else if (session.township) {
            const village = await prisma.village.findFirst({ where: { villageCode: session.township }, select: { villageName: true } });
            if (village) villageName = village.villageName;
        }

        return NextResponse.json({ ...session, villageName });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const body = await request.json();
        const session = await prisma.healthEduSession.update({
            where: { id: Number(id) },
            data: {
                clinicName: body.clinicName,
                sessionDate: new Date(body.sessionDate),
                orgName: body.orgName,
                recordNo: body.recordNo,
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
            },
        });
        return NextResponse.json(session);
    } catch {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        await prisma.healthEduSession.delete({ where: { id: Number(id) } });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
