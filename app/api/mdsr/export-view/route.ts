import prisma from '@/prisma/client';
import { type NextRequest, NextResponse } from 'next/server';

import * as XLSX from 'xlsx';

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const township = searchParams.get('township');
    const state = searchParams.get('state');

    // Build the WHERE clause for filtering
    let whereClause = '';
    const conditions: string[] = [];

    if (dateFrom) {
      conditions.push(`death_date >= '${dateFrom}'`);
    }
    if (dateTo) {
      conditions.push(`death_date <= '${dateTo}'`);
    }
    if (township) {
      conditions.push(`township_name = '${township}'`);
    }
    if (state) {
      conditions.push(`state_name = '${state}'`);
    }

    if (conditions.length > 0) {
      whereClause = 'WHERE ' + conditions.join(' AND ');
    }

    // Query the view with filters
    const query = `SELECT year,
            quarter,
            month,
            project_name AS project,
            organization_name AS organization,
            state_name AS state,
            township_name AS township,
            township_other,
            village_name AS village,
            village_other,
            nearest_clinic_name AS nearest_clinic,
            nearest_clinic_other AS nearest_clinic_other,
            distance_miles,
            distance_hours,
            distance_minutes,
            transport_method,
            transport_other,
            deceased_name AS deceased,
            ethnicity,
            age,
            age_display,
            death_period,
            weeks_before_birth,
            months_before_birth,
            hours_after_birth,
            days_after_birth,
            gravida,
            para,
            abortion,
            anc_visit_total,
            anc_visit_count,
            anc_visit_1_provider,
            anc_visit_1_place,
            anc_visit_1_place_other,
            anc_visit_2_provider,
            anc_visit_2_place,
            anc_visit_2_place_other,
            risk_symptoms,
            delivery_provider,
            delivery_place,
            delivery_provider_other,
            delivery_place_other,
            postnatal_provider,
            postnatal_place,
            direct_reasons,
            indirect_reasons,
            indirect_reason_other,
            death_location,
            death_time,
            death_date,
            death_summary,
            facility_name AS facility,
            facility_township,
            facility_type_label AS facility_type,
            admission_time,
            admission_date,
            delay1,
            delay_1_reason_1,
            delay_1_reason_2,
            delay_1_reason_3,
            delay2,
            delay_2_reason_1,
            delay_2_reason_2,
            delay_2_reason_3,
            delay3,
            delay_3_reason_1,
            delay_3_reason_2,
            delay_3_reason_3,
            lessons_learned,
            solutions,
            investigation_date,
            report_date,
            reporter_name AS reporter,
            reporter_position,
            reporter_org,
            reporter_state_name AS reporter_state,
            reporter_township_name AS reporter_township,
            reporter_village_name AS reporter_village,
            reporter_clinic_name AS reporter_clinic,
            remark,
            created_at,
            updated_at FROM view_mdsr_reports_export ${whereClause} ORDER BY created_at DESC`;

    const reports = await prisma.$queryRawUnsafe(query);

    if (!Array.isArray(reports) || reports.length === 0) {
      return NextResponse.json({ error: 'No reports found' }, { status: 404 });
    }

    // ✅ Convert keys to Title Case (e.g., state_name -> State Name)
    const formatHeader = (key: string) =>
      key
        .replace(/_/g, ' ') // replace underscores with space
        .replace(/\b\w/g, (char) => char.toUpperCase()); // capitalize each word

    const formattedData = reports.map((row) => {
      const newRow: Record<string, any> = {};
      for (const key in row) {
        newRow[formatHeader(key)] = row[key];
      }
      return newRow;
    });

    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    // Set column widths for better readability
    const columnWidths = [
      { wch: 15 }, // report_id
      { wch: 8 }, // year
      { wch: 8 }, // quarter
      { wch: 8 }, // month
      { wch: 15 }, // project_id
      { wch: 15 }, // org_id
      { wch: 15 }, // state_id
      { wch: 20 }, // state_name
      { wch: 15 }, // township_id
      { wch: 25 }, // township_name
      { wch: 20 }, // township_other
      { wch: 15 }, // village_id
      { wch: 25 }, // village_name
      { wch: 20 }, // village_other
      { wch: 15 }, // nearest_clinic_id
      { wch: 30 }, // nearest_clinic_name
      { wch: 12 }, // distance_miles
      { wch: 12 }, // distance_hours
      { wch: 12 }, // distance_minutes
      { wch: 20 }, // transport_method
      { wch: 20 }, // transport_other
      { wch: 30 }, // deceased_name
      { wch: 15 }, // ethnicity
      { wch: 8 }, // age
      { wch: 10 }, // age_unit
      { wch: 15 }, // age_display
      { wch: 12 }, // death_period
      { wch: 20 }, // death_period_label
      { wch: 15 }, // weeks_before_birth
      { wch: 15 }, // months_before_birth
      { wch: 15 }, // hours_after_birth
      { wch: 15 }, // days_after_birth
      { wch: 10 }, // gravida
      { wch: 10 }, // para
      { wch: 10 }, // abortion
      { wch: 12 }, // anc_visit_total
      { wch: 12 }, // anc_visit_count
    ];

    worksheet['!cols'] = columnWidths;

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'MDSR Reports');

    // Generate buffer
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    // Create filename with timestamp
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `mdsr_reports_${timestamp}.xlsx`;

    // Return the Excel file
    return new NextResponse(buffer, {
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('[v0] Export error:', error);
    return NextResponse.json(
      {
        error: 'Failed to export reports',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
