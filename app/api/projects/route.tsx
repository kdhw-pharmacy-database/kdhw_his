import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  try {
    const projects: any[] = await prisma.project.findMany({
      where: {
        projectName: {
          in: [
            'SDC',
            'SPP',
            'REACH',
            'OtherProject',
            'Secondary Level',
            'CHAIN',
          ],
        },
      },
    });

    const transformProjects: LabelValue[] = projects.map((project) => ({
      label: project.projectName,
      value: project.projectId,
    }));
    return NextResponse.json(transformProjects);
  } catch (error) {
    return NextResponse.json([]);
  }
}
