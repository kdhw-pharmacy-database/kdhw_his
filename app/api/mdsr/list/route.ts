import prisma from '@/prisma/client';
import { type NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    // Build the WHERE clause for filtering
    let whereClause = '';
    const conditions: string[] = [];

    if (dateFrom) {
      conditions.push(`death_date >= '${dateFrom}'`);
    }
    if (dateTo) {
      conditions.push(`death_date <= '${dateTo}'`);
    }

    if (conditions.length > 0) {
      whereClause = 'WHERE ' + conditions.join(' AND ');
    }

    // Query the view with filters - select only fields needed for list display
    const query = `
      SELECT 
        report_id as id,
        report_date as "reportDate",
        deceased_name as "deceasedName",
        age as "deceasedAge",
        age_display as "ageDisplay",
        death_date as "deathDate",
        death_location as "deathPlace",
        direct_reasons as "causeOfDeath",
        state_name as "divisionName",
        township_name as "townshipName",
        village_name as "villageName",
        created_at as "createdAt"
      FROM view_mdsr_reports_export 
      ${whereClause} 
      ORDER BY created_at DESC
    `;

    const reports = await prisma.$queryRawUnsafe(query);

    return NextResponse.json(reports);
  } catch (error) {
    console.error('[v0] List fetch error:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch reports',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
