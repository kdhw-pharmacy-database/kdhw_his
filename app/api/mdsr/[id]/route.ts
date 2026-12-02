import prisma from '@/prisma/client';
import { type NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  try {
    const report = await prisma.mDSRReport.findUnique({
      where: { id: id },
    });

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    // return NextResponse.json(report);
    const parsedReport = {
      ...report,
      deliveryProvider: Array.isArray(report.deliveryProvider)
        ? report.deliveryProvider
        : [],
      deliveryPlace: Array.isArray(report.deliveryPlace)
        ? report.deliveryPlace
        : [],
      postnatalProvider: Array.isArray(report.postnatalProvider)
        ? report.postnatalProvider
        : [],
      postnatalPlace: Array.isArray(report.postnatalPlace)
        ? report.postnatalPlace
        : [],
      riskSymptoms: Array.isArray(report.riskSymptoms)
        ? report.riskSymptoms
        : [],
    };

    return NextResponse.json(parsedReport);
  } catch (error) {
    console.error('[v0] Error fetching MDSR report:', error);
    return NextResponse.json(
      { error: 'Failed to fetch report' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  try {
    const body = await request.json();
    const quarter = Math.ceil(body.month / 3);
    // Convert empty strings to null for DateTime fields
    const processedData = {
      ...body,
      admissionDate: body.admissionDate === '' ? null : body.admissionDate,
      deathDate: body.deathDate === '' ? null : body.deathDate,
      investigationDate:
        body.investigationDate === '' ? null : body.investigationDate,
      reportDate: body.reportDate === '' ? null : body.reportDate,
      // Add other DateTime fields as needed
    };

    // If you need to convert valid date strings to ISO format
    if (
      processedData.admissionDate &&
      typeof processedData.admissionDate === 'string'
    ) {
      processedData.admissionDate = new Date(
        processedData.admissionDate
      ).toISOString();
    }
    if (
      processedData.deathDate &&
      typeof processedData.deathDate === 'string'
    ) {
      processedData.deathDate = new Date(processedData.deathDate).toISOString();
    }
    if (
      processedData.investigationDate &&
      typeof processedData.investigationDate === 'string'
    ) {
      processedData.investigationDate = new Date(
        processedData.investigationDate
      ).toISOString();
    }
    if (
      processedData.reportDate &&
      typeof processedData.reportDate === 'string'
    ) {
      processedData.reportDate = new Date(
        processedData.reportDate
      ).toISOString();
    }

    const report = await prisma.mDSRReport.update({
      where: { id: id },
      data: processedData,
    });

    // const report = await prisma.mDSRReport.update({
    //   where: { id: id },
    //   data: body,
    // });

    return NextResponse.json(report);
  } catch (error) {
    console.error('[v0] Error updating MDSR report:', error);
    return NextResponse.json(
      { error: 'Failed to update report' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  try {
    await prisma.mDSRReport.delete({
      where: { id: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[v0] Error deleting MDSR report:', error);
    return NextResponse.json(
      { error: 'Failed to delete report' },
      { status: 500 }
    );
  }
}
