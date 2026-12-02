import prisma from '@/prisma/client';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Calculate quarter from month
    const quarter = Math.ceil(body.month / 3);

    const report = await prisma.mDSRReport.create({
      data: {
        year: body.year,
        quarter,
        month: body.month,
        projectId: body.projectId,
        orgId: body.orgId || 'CPI-05',

        // Deceased Location
        state: body.state || 'DIV-04',
        township: body.township,
        townshipOther: body.townshipOther,
        village: body.village,
        villageOther: body.villageOther,
        nearestClinic: body.nearestClinic,
        nearestClinicOther: body.nearestClinicOther,
        distanceMiles: body.distanceMiles,
        distanceHours: body.distanceHours,
        distanceMinutes: body.distanceMinutes,
        transportMethod: body.transportMethod,
        transportOther: body.transportOther,

        // Deceased Information
        deceasedName: body.deceasedName,
        ethnicity: body.ethnicity,
        age: body.age,

        // Death Information
        deathPeriod: body.deathPeriod,
        weeksBeforeBirth: body.weeksBeforeBirth,
        monthsBeforeBirth: body.monthsBeforeBirth,
        hoursAfterBirth: body.hoursAfterBirth,
        daysAfterBirth: body.daysAfterBirth,

        // Pregnancy Information
        gravida: body.gravida,
        para: body.para,
        abortion: body.abortion,
        ancVisitTotal: body.ancVisitTotal,
        ancVisitCount: body.ancVisitCount,

        // ANC Visits
        ancVisit1Provider: body.ancVisit1Provider,
        ancVisit1Place: body.ancVisit1Place,
        ancVisit1PlaceOther: body.ancVisit1PlaceOther,
        ancVisit2Provider: body.ancVisit2Provider,
        ancVisit2Place: body.ancVisit2Place,
        ancVisit2PlaceOther: body.ancVisit2PlaceOther,
        ancVisit3Provider: body.ancVisit3Provider,
        ancVisit3Place: body.ancVisit3Place,
        ancVisit3PlaceOther: body.ancVisit3PlaceOther,
        ancVisit4Provider: body.ancVisit4Provider,
        ancVisit4Place: body.ancVisit4Place,
        ancVisit4PlaceOther: body.ancVisit4PlaceOther,
        ancVisit5Provider: body.ancVisit5Provider,
        ancVisit5Place: body.ancVisit5Place,
        ancVisit5PlaceOther: body.ancVisit5PlaceOther,

        // Risk Symptoms
        riskSymptoms: body.riskSymptoms || [],

        // Delivery Information
        deliveryProvider: body.deliveryProvider || [],
        deliveryPlace: body.deliveryPlace || [],
        deliveryProviderOther: body.deliveryProviderOther,
        deliveryPlaceOther: body.deliveryPlaceOther,

        // Postnatal Information
        postnatalProvider: body.postnatalProvider || [],
        postnatalPlace: body.postnatalPlace || [],
        postnatalProviderOther: body.postnatalProviderOther,
        postnatalPlaceOther: body.postnatalPlaceOther,

        // Death Reasons
        directReasons: body.directReasons,
        indirectReasons: body.indirectReasons,
        directReasonOther: body.directReasonOther,
        indirectReasonOther: body.indirectReasonOther,

        // Death Location
        deathLocation: body.deathLocation,
        deathTime: body.deathTime,
        deathDate: new Date(body.deathDate),
        deathSummary: body.deathSummary,
        facilityName: body.facilityName,
        facilityTownship: body.facilityTownship,
        facilityType: body.facilityType,
        admissionTime: body.admissionTime,
        admissionDate: body.admissionDate ? new Date(body.admissionDate) : null,

        // Delays
        delay1: body.delay1,
        delay1Reason1: body.delay1Reason1,
        delay1Reason2: body.delay1Reason2,
        delay1Reason3: body.delay1Reason3,
        delay2: body.delay2,
        delay2Reason1: body.delay2Reason1,
        delay2Reason2: body.delay2Reason2,
        delay2Reason3: body.delay2Reason3,
        delay3: body.delay3,
        delay3Reason1: body.delay3Reason1,
        delay3Reason2: body.delay3Reason2,
        delay3Reason3: body.delay3Reason3,

        // Lessons and Solutions
        lessonsLearned: body.lessonsLearned,
        solutions: body.solutions,

        // Reporter Information
        investigationDate: new Date(body.investigationDate),
        reportDate: new Date(body.reportDate),
        reporterName: body.reporterName,
        reporterPosition: body.reporterPosition,
        reporterOrg: body.reporterOrg || 'default-org',
        reporterState: body.reporterState,
        reporterTownship: body.reporterTownship,
        reporterVillage: body.reporterVillage,
        reporterClinic: body.reporterClinic,
        remark: body.remark,
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch (error) {
    console.error('Error creating MDSR report:', error);
    return NextResponse.json(
      { error: 'Failed to create MDSR report' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year');
    const month = searchParams.get('month');

    const where: any = {};
    if (year) where.year = Number.parseInt(year);
    if (month) where.month = Number.parseInt(month);

    const reports = await prisma.mDSRReport.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Error fetching MDSR reports:', error);
    return NextResponse.json(
      { error: 'Failed to fetch MDSR reports' },
      { status: 500 }
    );
  }
}
