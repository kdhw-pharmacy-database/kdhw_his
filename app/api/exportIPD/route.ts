import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
var XLSX = require('xlsx');
import * as fs from 'fs';
import { KDHWORGCODE } from '@/lib/constants';
import { logUserAction } from '@/lib/serverUtils';

XLSX.set_fs(fs);

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const option = url.searchParams.get('option');
  const projects = url.searchParams.get('projects')
    ? url.searchParams.get('projects')!.split(',').filter(Boolean)
    : [];
  const townships = url.searchParams.get('townships')
    ? url.searchParams.get('townships')!.split(',').filter(Boolean)
    : [];
  const clinics = url.searchParams.get('clinics')
    ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
    : [];
  //log action
  try {
    await logUserAction(
      `IPD export ${from} to ${to}`, // action
      'export' // actionType
    );
  } catch (error) {
    console.error('Error logging user action:', error);
  }

  let query = `SELECT * from VIEW_IPD
  `;
  if (option === 'insertedDate') {
    query += `WHERE InsertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
  } else {
    query += `WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
  }
  const params: any[] = [from, to, KDHWORGCODE];
  if (projects.length > 0) {
    query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }
  // Add condition for townships
  if (townships.length > 0) {
    query += ` AND tspId IN (${townships.map(() => '?').join(', ')})`;
    params.push(...townships);
  }

  // Add condition for clinics
  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  // Execute query
  const data = await prisma.$queryRawUnsafe(query, ...params);

  return NextResponse.json(data); //response as excel file
}
