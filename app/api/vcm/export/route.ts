import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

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
            orderBy: { meetingDate: 'desc' },
        });

        if (records.length === 0) {
            return NextResponse.json({ error: 'No records found' }, { status: 404 });
        }

        // Resolve village codes
        const villageCodes = Array.from(new Set(records.map(r => r.village).filter(Boolean))) as string[];
        const villages = villageCodes.length > 0
            ? await prisma.village.findMany({ where: { villageCode: { in: villageCodes } }, select: { villageCode: true, villageName: true } })
            : [];
        const villageMap = Object.fromEntries(villages.map(v => [v.villageCode, v.villageName]));

        const workbook = XLSX.utils.book_new();

        // Sheet 1: Summary
        const summaryRows = records.map((r) => ({
            'ID': r.id,
            'Clinic': r.clinicName,
            'Meeting Date': format(new Date(r.meetingDate), 'yyyy-MM-dd'),
            'Village': r.village ? (villageMap[r.village] ?? r.village) : '',
            'Township': r.township || '',
            'Organization': r.orgName || '',
            'Place': r.place || '',
            'Male': r.maleCount,
            'Female': r.femaleCount,
            'Total': r.totalCount,
            'Discussion': r.discussion || '',
            'Decision': r.decision || '',
            'Future Work': r.futureWork || '',
            'Public Consultation': r.publicConsultation || '',
            'Created At': format(new Date(r.createdAt), 'yyyy-MM-dd HH:mm'),
        }));

        const summarySheet = XLSX.utils.json_to_sheet(summaryRows);
        summarySheet['!cols'] = [
            { wch: 6 }, { wch: 25 }, { wch: 14 }, { wch: 20 }, { wch: 15 },
            { wch: 20 }, { wch: 20 }, { wch: 8 }, { wch: 8 }, { wch: 8 },
            { wch: 40 }, { wch: 40 }, { wch: 40 }, { wch: 40 }, { wch: 18 },
        ];
        XLSX.utils.book_append_sheet(workbook, summarySheet, 'Minutes');

        // Sheet 2: Attendees
        const attendeeRows: any[] = [];
        for (const r of records) {
            const attendees: any[] = JSON.parse(r.attendees || '[]');
            attendees.forEach((a, idx) => {
                attendeeRows.push({
                    'Meeting ID': r.id,
                    'Clinic': r.clinicName,
                    'Meeting Date': format(new Date(r.meetingDate), 'yyyy-MM-dd'),
                    'Village': r.village ? (villageMap[r.village] ?? r.village) : '',
                    'No.': idx + 1,
                    'Name': a.name || '',
                    'Work Performed': a.workPerformed || '',
                    'Age': a.age || '',
                    'Gender': a.gender === 'M' ? 'Male' : a.gender === 'F' ? 'Female' : '',
                });
            });
        }

        if (attendeeRows.length > 0) {
            const attendeeSheet = XLSX.utils.json_to_sheet(attendeeRows);
            attendeeSheet['!cols'] = [
                { wch: 10 }, { wch: 25 }, { wch: 14 }, { wch: 20 },
                { wch: 6 }, { wch: 25 }, { wch: 22 }, { wch: 6 }, { wch: 10 },
            ];
            XLSX.utils.book_append_sheet(workbook, attendeeSheet, 'Attendees');
        }

        const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
        const filename = `vcm_minutes_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition': `attachment; filename="${filename}"`,
            },
        });
    } catch (error) {
        console.error('Export error:', error);
        return NextResponse.json({ error: 'Failed to export' }, { status: 500 });
    }
}
