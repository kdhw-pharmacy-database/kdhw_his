import { KDHWORGCODE } from '@/lib/constants';
import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const townshipId = searchParams.get('townshipId');
  const clnCode = searchParams.get('clnCode');

  // If clnCode is provided, fetch villages linked to that clinic via VillageOrgProj
  if (clnCode) {
    try {
      const villageOrgProjs = await prisma.villageOrgProj.findMany({
        where: { clnCode },
        select: { villageCode: true },
      });

      const villageCodes = villageOrgProjs
        .map((v) => v.villageCode)
        .filter(Boolean) as string[];

      if (villageCodes.length === 0) {
        return NextResponse.json([]);
      }

      const villages = await prisma.village.findMany({
        where: {
          villageCode: { in: villageCodes },
          villageName: { not: 'Other Village' },
        },
        include: {
          township: { include: { division: true } },
        },
        orderBy: { villageName: 'asc' },
      });

      const transformVillage = villages.map((village) => ({
        label: village.villageName,
        value: village.villageCode,
        townshipCode: village?.township?.tspId,
        townshipName: village?.township?.tspName,
        divisionId: village?.township?.divId,
        divisionName: village?.township?.division?.divName,
      }));

      return NextResponse.json(transformVillage);
    } catch (error) {
      console.error('[villages] Error fetching by clnCode:', error);
      return NextResponse.json([], { status: 500 });
    }
  }

  if (townshipId) {
    try {
      // const where = townshipId ? { townshipId } : {};

      const villages = await prisma.village.findMany({
        where: { tspId: townshipId, villageName: { not: 'Other Village' } },
        // include: {
        //   township: true,
        // },
        orderBy: { villageName: 'asc' },
      });

      return NextResponse.json(villages);
    } catch (error) {
      console.error('[v0] Error fetching villages:', error);
      return NextResponse.json(
        { error: 'Failed to fetch villages' },
        { status: 500 }
      );
    }
  }

  try {
    const url = new URL(request.url);
    const proj = url.searchParams.get('proj');
    //console.log('Project Id on village : ', proj);
    // const to = url.searchParams.get('to');

    const orgCodeList = ['CPI-05', 'CPI-06', 'CPI-07', 'CPI-20'];

    const villages = await prisma.village.findMany({
      include: {
        township: { include: { division: true } }, // Include related township
        villageOrgProjs: {
          where: {
            AND: [
              {
                OR: [
                  { clnCode: { startsWith: 'KDHW' } },
                  { clnCode: { startsWith: 'TNTH' } },
                  { clnCode: { startsWith: 'B' } },
                  { clnCode: { startsWith: 'O' } },
                ],
              },
              proj === 'P-990'
                ? {
                  vopInfomx: 1,
                  vopStatus: 1,
                  orgCode: { in: orgCodeList }, // orgCode IN ('CPI-05', 'CPI-06', 'CPI-07', 'CPI-20')
                }
                : {
                  orgCode: KDHWORGCODE, // Filter VillageOrgProj by orgCode
                  // projCode: proj, // Filter by projCode
                },
            ],
          },
        },
      },
      where: {
        AND: [
          { villageName: { not: 'Other Village' } },
          {
            villageOrgProjs: {
              some:
                proj === 'P-990'
                  ? {
                    vopInfomx: 1,
                    vopStatus: 1,
                    orgCode: { in: orgCodeList },
                  }
                  : {
                    orgCode: KDHWORGCODE,
                    // projCode: proj,
                  },
            },
          },
        ],
      },
      orderBy: { villageName: 'asc' },
    });

    const transformVillage: any = villages.map((village) => ({
      label: village.villageName,
      value: village.villageCode,
      townshipCode: village?.township?.tspId,
      townshipName: village?.township?.tspName,
      divisionId: village?.township?.divId,
      divisionName: village?.township?.division?.divName,
    }));

    return NextResponse.json(transformVillage);
  } catch (error) {
    return NextResponse.json([]);
  }
}
