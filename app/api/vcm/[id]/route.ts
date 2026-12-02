import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const record = await prisma.vcmMinutes.findUnique({ where: { id: Number(id) } });
        if (!record) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        let villageName = record.village;
        if (record.village) {
            const village = await prisma.village.findFirst({ where: { villageCode: record.village }, select: { villageName: true } });
            if (village) villageName = village.villageName;
        }

        return NextResponse.json({ ...record, villageName });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const body = await request.json();
        const record = await prisma.vcmMinutes.update({
            where: { id: Number(id) },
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
            },
        });
        return NextResponse.json(record);
    } catch {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        await prisma.vcmMinutes.delete({ where: { id: Number(id) } });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
