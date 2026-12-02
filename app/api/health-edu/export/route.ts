import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

const TOPICS = [
    'Sexual and Reproductive Health and Rights (SRHR)',
    'Antenatal Care (ANC)',
    'Delivery Care',
    'Postnatal Care (PNC)',
    'Newborn Care',
    'Personal Hygiene',
    'Communicable Diseases',
    'Non-Communicable Diseases',
    'Environmental Sanitation',
    'Mental Health',
    'Others (Please specify)',
];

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
            orderBy: { sessionDate: 'desc' },
        });

        if (sessions.length === 0) {
            return NextResponse.json({ error: 'No records found' }, { status: 404 });
        }

        // Resolve village codes → names
        const villageCodes = Array.from(new Set(sessions.map(s => s.township).filter(Boolean))) as string[];
        const villages = villageCodes.length > 0
            ? await prisma.village.findMany({ where: { villageCode: { in: villageCodes } }, select: { villageCode: true, villageName: true } })
            : [];
        const villageMap = Object.fromEntries(villages.map(v => [v.villageCode, v.villageName]));

        const workbook = XLSX.utils.book_new();

        // ── Sheet 1: Session Summary ──────────────────────────────────────────────
        const summaryRows = sessions.map((s) => {
            const topics: string[] = JSON.parse(s.sessionTopic || '[]');
            const topicColumns: Record<string, number> = {};
            for (const t of TOPICS) {
                topicColumns[t] = topics.includes(t) ? 1 : 0;
            }
            return {
                'ID': s.id,
                'Clinic Name': s.clinicName,
                'Session Date': format(new Date(s.sessionDate), 'yyyy-MM-dd'),
                'Organization': s.orgName || '',
                'Record No': s.recordNo || '',
                'Village': s.township
                    ? (s.township === 'OTH-001-VIL-001' && s.customVillageName
                        ? s.customVillageName
                        : (villageMap[s.township] ?? s.township))
                    : '',
                'Custom Village': s.customVillageName || '',
                ...topicColumns,
                'Topic Other': s.topicOther || '',
                'Male <15': s.maleUnder15,
                'Female <15': s.femaleUnder15,
                'Male ≥15': s.maleOver15,
                'Female ≥15': s.femaleOver15,
                'Total Male': s.totalMale,
                'Total Female': s.totalFemale,
                'Grand Total': s.grandTotal,
                'Notes': s.notes || '',
                'Reporter': s.reporterName || '',
                'Created At': format(new Date(s.createdAt), 'yyyy-MM-dd HH:mm'),
            };
        });

        const summarySheet = XLSX.utils.json_to_sheet(summaryRows);
        // ID, Clinic, Date, Org, RecordNo, Village, CustomVillage, 11 topics, TopicOther, M<15, F<15, M>=15, F>=15, TM, TF, GT, Notes, Reporter, Created
        summarySheet['!cols'] = [
            { wch: 6 }, { wch: 25 }, { wch: 14 }, { wch: 20 }, { wch: 12 },
            { wch: 20 }, { wch: 20 },
            ...TOPICS.map(() => ({ wch: 12 })),
            { wch: 20 }, { wch: 10 }, { wch: 10 },
            { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, { wch: 12 },
            { wch: 40 }, { wch: 20 }, { wch: 18 },
        ];
        XLSX.utils.book_append_sheet(workbook, summarySheet, 'Sessions');

        // ── Sheet 2: Attendees ────────────────────────────────────────────────────
        const attendeeRows: any[] = [];
        for (const s of sessions) {
            const attendees: any[] = JSON.parse(s.attendees || '[]');
            attendees.forEach((a, idx) => {
                attendeeRows.push({
                    'Session ID': s.id,
                    'Clinic Name': s.clinicName,
                    'Session Date': format(new Date(s.sessionDate), 'yyyy-MM-dd'),
                    'Village': s.township ? (villageMap[s.township] ?? s.township) : '',
                    'No.': idx + 1,
                    'Name (အမည်)': a.name || '',
                    'Age (အသက်)': a.age || '',
                    'Male (ကျား)': a.sex === 'M' ? 'M' : (a.male || ''),
                    'Female (မ)': a.sex === 'F' ? 'F' : (a.female || ''),
                    'Occupation (အလုပ်အကိုင်)': a.occupation || '',
                    'Disability (မသန်စွမ်း)': a.disability || '',
                    'IDP': a.idp || '',
                });
            });
        }

        if (attendeeRows.length > 0) {
            const attendeeSheet = XLSX.utils.json_to_sheet(attendeeRows);
            attendeeSheet['!cols'] = [
                { wch: 10 }, { wch: 25 }, { wch: 14 }, { wch: 6 },
                { wch: 25 }, { wch: 8 }, { wch: 8 }, { wch: 8 },
                { wch: 20 }, { wch: 14 }, { wch: 8 },
            ];
            XLSX.utils.book_append_sheet(workbook, attendeeSheet, 'Attendees');
        }

        const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
        const filename = `health_edu_sessions_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;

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
