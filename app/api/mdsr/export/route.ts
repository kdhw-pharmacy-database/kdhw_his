import prisma from '@/prisma/client';
import { type NextRequest, NextResponse } from 'next/server';

import * as XLSX from 'xlsx';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const dateFrom = url.searchParams.get('dateFrom');
    const dateTo = url.searchParams.get('dateTo');

    const where: any = {};

    if (dateFrom || dateTo) {
      where.deathDate = {};
      if (dateFrom) where.deathDate.gte = new Date(dateFrom);
      if (dateTo) where.deathDate.lte = new Date(dateTo);
    }

    const reports = await prisma.mDSRReport.findMany({
      where,
      // include: {
      //   tsp: true,
      //   vlg: true,
      //   // nearestCl: true,
      //   facilityTsp: true,
      //   // facilityVlg: true,
      //   // facilityCl: true,
      //   reporterTsp: true,
      //   reporterVlg: true,
      //   // reporterCl: true,
      //   organization: true,
      //   pj: true,
      // },
      orderBy: { createdAt: 'desc' },
    });

    const excelData = reports.map((report) => ({
      // Report Information
      Year: report.year,
      Quarter: report.quarter,
      Month: report.month,
      // 'Project ID': report.pj?.projectName,
      // 'Organization ID': report.organization?.orgName,

      // Deceased Location Information
      State: report.state,
      // Township: report.tsp?.tspName || 'Other',
      'Township (Other)': report.townshipOther || '',
      // Village: report.vlg?.villageName || 'Other',
      'Village (Other)': report.villageOther || '',
      'Nearest Clinic': report.nearestClinic,
      'Distance (Miles)': report.distanceMiles,
      'Distance (Hours)': report.distanceHours,
      'Distance (Minutes)': report.distanceMinutes,
      'Transport Method': report.transportMethod,
      'Transport (Other)': report.transportOther || '',

      // Deceased Information
      'Deceased Name': report.deceasedName,
      Ethnicity: report.ethnicity,
      Age: report.age,
      'Age Unit': report.ageUnit,

      // Death Information
      'Death Period':
        report.deathPeriod === '1'
          ? 'Before Birth'
          : report.deathPeriod === '2'
            ? 'During Birth'
            : 'After Birth',
      'Weeks Before Birth': report.weeksBeforeBirth || '',
      'Months Before Birth': report.monthsBeforeBirth || '',
      'Hours After Birth': report.hoursAfterBirth || '',
      'Days After Birth': report.daysAfterBirth || '',

      // Pregnancy Information
      Gravida: report.gravida,
      Para: report.para,
      Abortion: report.abortion,
      'ANC Visit Total': report.ancVisitTotal,
      'ANC Visit Count': report.ancVisitCount,

      // ANC Visit 1
      'ANC Visit 1 Provider': report.ancVisit1Provider || '',
      'ANC Visit 1 Place': report.ancVisit1Place || '',
      'ANC Visit 1 Place (Other)': report.ancVisit1PlaceOther || '',

      // ANC Visit 2
      'ANC Visit 2 Provider': report.ancVisit2Provider || '',
      'ANC Visit 2 Place': report.ancVisit2Place || '',
      'ANC Visit 2 Place (Other)': report.ancVisit2PlaceOther || '',

      // ANC Visit 3
      'ANC Visit 3 Provider': report.ancVisit3Provider || '',
      'ANC Visit 3 Place': report.ancVisit3Place || '',
      'ANC Visit 3 Place (Other)': report.ancVisit3PlaceOther || '',

      // ANC Visit 4
      'ANC Visit 4 Provider': report.ancVisit4Provider || '',
      'ANC Visit 4 Place': report.ancVisit4Place || '',
      'ANC Visit 4 Place (Other)': report.ancVisit4PlaceOther || '',

      // ANC Visit 5
      'ANC Visit 5 Provider': report.ancVisit5Provider || '',
      'ANC Visit 5 Place': report.ancVisit5Place || '',
      'ANC Visit 5 Place (Other)': report.ancVisit5PlaceOther || '',

      // Risk Symptoms
      'Risk Symptoms': Array.isArray(report.riskSymptoms)
        ? (report.riskSymptoms as string[]).join(', ')
        : '',

      // Delivery Information
      'Delivery Provider': report.deliveryProvider || '',
      'Delivery Place': report.deliveryPlace || '',
      'Delivery Provider (Other)': report.deliveryProviderOther || '',
      'Delivery Place (Other)': report.deliveryPlaceOther || '',

      // Postnatal Information
      'Postnatal Provider': report.postnatalProvider || '',
      'Postnatal Place': report.postnatalPlace || '',
      'Postnatal Provider (Other)': report.postnatalProviderOther || '',
      'Postnatal Place (Other)': report.postnatalPlaceOther || '',

      // Death Reasons
      'Direct Reasons': Array.isArray(report.directReasons)
        ? (report.directReasons as string[]).join(', ')
        : '',
      'Direct Reason (Other)': report.directReasonOther || '',
      'Indirect Reasons': Array.isArray(report.indirectReasons)
        ? (report.indirectReasons as string[]).join(', ')
        : '',
      'Indirect Reason (Other)': report.indirectReasonOther || '',

      // Death Location
      'Death Location':
        report.deathLocation === '1'
          ? 'Home'
          : report.deathLocation === '2'
            ? 'Road'
            : report.deathLocation === '3'
              ? 'Health Facility'
              : 'Referred Facility',
      'Death Time': report.deathTime,
      'Death Date': new Date(report.deathDate).toLocaleDateString(),
      'Death Summary': report.deathSummary || '',
      'Facility Name': report.facilityName || '',
      // 'Facility Township': report.facilityTsp?.tspName || '',
      'Facility Type':
        report.facilityType === '1'
          ? 'Public'
          : report.facilityType === '2'
            ? 'Private'
            : '',
      'Admission Time': report.admissionTime || '',
      'Admission Date': report.admissionDate
        ? new Date(report.admissionDate).toLocaleDateString()
        : '',

      // Delays
      'Delay 1': report.delay1 ? 'Yes' : 'No',
      'Delay 1 Reason 1': report.delay1Reason1 || '',
      'Delay 1 Reason 2': report.delay1Reason2 || '',
      'Delay 1 Reason 3': report.delay1Reason3 || '',
      'Delay 2': report.delay2 ? 'Yes' : 'No',
      'Delay 2 Reason 1': report.delay2Reason1 || '',
      'Delay 2 Reason 2': report.delay2Reason2 || '',
      'Delay 2 Reason 3': report.delay2Reason3 || '',
      'Delay 3': report.delay3 ? 'Yes' : 'No',
      'Delay 3 Reason 1': report.delay3Reason1 || '',
      'Delay 3 Reason 2': report.delay3Reason2 || '',
      'Delay 3 Reason 3': report.delay3Reason3 || '',

      // Lessons and Solutions
      'Lessons Learned': report.lessonsLearned || '',
      Solutions: report.solutions || '',

      // Reporter Information
      'Investigation Date': new Date(
        report.investigationDate
      ).toLocaleDateString(),
      'Report Date': new Date(report.reportDate).toLocaleDateString(),
      'Reporter Name': report.reporterName,
      'Reporter Position': report.reporterPosition,
      'Reporter Organization': report.reporterOrg,
      'Reporter State': report.reporterState,
      // 'Reporter Township': report.reporterTsp?.tspName,
      // 'Reporter Village': report.reporterVlg?.villageName,
      'Reporter Clinic': report.reporterClinic,
      Remark: report.remark || '',

      // System Fields
      Status: report.status,
      'Sync Status': report.syncStatus,
      'Created At': new Date(report.createdAt).toLocaleDateString(),
      'Updated At': new Date(report.updatedAt).toLocaleDateString(),
    }));

    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    const columnWidths = Array(Object.keys(excelData[0] || {}).length).fill({
      wch: 20,
    });
    worksheet['!cols'] = columnWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, 'MDSR Reports');

    // Generate buffer
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buffer, {
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="mdsr-reports-${new Date().toISOString().split('T')[0]}.xlsx"`,
      },
    });
  } catch (error) {
    console.error('[v0] Error exporting MDSR reports:', error);
    return NextResponse.json(
      { error: 'Failed to export reports' },
      { status: 500 }
    );
  }
}
