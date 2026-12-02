import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const register = await prisma.vhcRegister.findUnique({ where: { id: Number(id) } });
        if (!register) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        // Resolve village name
        let villageName = register.village;
        if (register.village) {
            const village = await prisma.village.findFirst({ where: { villageCode: register.village }, select: { villageName: true } });
            if (village) villageName = village.villageName;
        }

        return NextResponse.json({ ...register, villageName });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        const body = await request.json();
        const register = await prisma.vhcRegister.update({
            where: { id: Number(id) },
            data: {
                clinicName: body.clinicName,
                registerDate: new Date(body.registerDate),
                village: body.village,
                place: body.place,
                maleCount: body.maleCount || 0,
                femaleCount: body.femaleCount || 0,
                totalCount: body.totalCount || 0,
                members: JSON.stringify(body.members || []),
            },
        });
        return NextResponse.json(register);
    } catch {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    try {
        await prisma.vhcRegister.delete({ where: { id: Number(id) } });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
