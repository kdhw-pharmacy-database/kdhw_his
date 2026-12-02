import prisma from '@/prisma/client';

const SKILLED = '1,2,6,7,12';

const DX = {
  diarrhoea: [11, 12, 13, 50, 54, 76, 77, 176, 204, 206],
  urti: [48, 124, 151, 200, 218, 219, 221, 222],
  lrti: [27, 37, 159, 198, 199],
  anaemia: [3, 227, 228],
  vitaminA: [118, 127],
  worms: [24, 146],
  beriberi: [6],
  diabetes: [10, 99, 100],
  hypertension: [23],
  hepatitis: [20],
  uti: [49, 55],
  road: [40, 57],
  war: [18, 25],
  bite: [147, 148, 149],
  abortion: [1],
  aph: [4],
  pph: [38, 135],
  pneumonia: [37, 159, 198, 199],
  orsZinc: [12],
} as const;

export type IndicatorCounts = Record<`i${number}`, number>;

function dxIn(columnPrefix: string, codes: readonly number[]) {
  const list = codes.join(',');
  return `(${columnPrefix}1 IN (${list}) OR ${columnPrefix}2 IN (${list}) OR ${columnPrefix}3 IN (${list}))`;
}

function ageDays(alias: string, prefix: string) {
  return `CASE
    WHEN ${alias}.${prefix}AGEUNIT = 1 THEN IFNULL(${alias}.${prefix}AGE, 99999)
    WHEN ${alias}.${prefix}AGEUNIT = 30 THEN IFNULL(${alias}.${prefix}AGE, 99999) * 30
    ELSE IFNULL(${alias}.${prefix}AGE, 99999) * 365
  END`;
}

function num(value: unknown) {
  if (typeof value === 'bigint') return Number(value);
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function rowCounts(row: Record<string, unknown> | undefined) {
  const out: IndicatorCounts = {};
  if (!row) return out;
  for (const [key, value] of Object.entries(row)) {
    out[key as `i${number}`] = num(value);
  }
  return out;
}

const active = (alias: string, column: string) =>
  `(${alias}.${column} IS NULL OR ${alias}.${column} < 3)`;

export async function getIndicatorCounts(
  from: string,
  to: string
): Promise<IndicatorCounts> {
  const gmAge = ageDays('g', 'GM');
  const under5 = `${gmAge} < 1825`;
  const imci = `g.GMGMTYPE = 2 AND ${under5}`;
  const diarrhoea = `(${dxIn('g.GMDX', DX.diarrhoea)} OR g.GMDIARRHOEA IN (1,2,3))`;
  const pneumonia = `(${dxIn('g.GMDX', DX.pneumonia)} OR g.GMPNEUMONIA IN (1,2))`;
  const dates = [from, to];

  const gmSql = `
    SELECT
      COUNT(*) AS i1,
      COUNT(DISTINCT IF(${diarrhoea}, g.GMREGID, NULL)) AS i2,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.urti)}, g.GMREGID, NULL)) AS i3,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.lrti)} OR g.GMPNEUMONIA IN (1,2), g.GMREGID, NULL)) AS i4,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.anaemia)}, g.GMREGID, NULL)) AS i5,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.vitaminA)}, g.GMREGID, NULL)) AS i6,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.worms)}, g.GMREGID, NULL)) AS i7,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.beriberi)}, g.GMREGID, NULL)) AS i8,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.diabetes)}, g.GMREGID, NULL)) AS i9,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.hypertension)}, g.GMREGID, NULL)) AS i10,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.hepatitis)}, g.GMREGID, NULL)) AS i11,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.uti)}, g.GMREGID, NULL)) AS i12,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.road)}, g.GMREGID, NULL)) AS i13,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.war)}, g.GMREGID, NULL)) AS i14,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.bite)}, g.GMREGID, NULL)) AS i15,
      COUNT(DISTINCT IF(${dxIn('g.GMDX', DX.aph)}, g.GMREGID, NULL)) AS i21,
      SUM(IF(${imci}, 1, 0)) AS i36,
      COUNT(DISTINCT IF(${imci} AND ${diarrhoea}, g.GMREGID, NULL)) AS i37,
      COUNT(DISTINCT IF(${imci} AND (g.GMDIARRHOEA = 2 OR ${dxIn('g.GMDX', DX.orsZinc)}), g.GMREGID, NULL)) AS i38,
      COUNT(DISTINCT IF(${imci} AND ${pneumonia}, g.GMREGID, NULL)) AS i39,
      COUNT(DISTINCT IF(${imci} AND g.GMPNEUMONIA = 1, g.GMREGID, NULL)) AS i40
    FROM TBL_GM g
    WHERE ${active('g', 'GMSTATUS')}
      AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
  `;

  const ancSql = `
    SELECT COUNT(DISTINCT a.ANREGID) AS i18
    FROM TBL_ANC a
    WHERE ${active('a', 'ANSTATUS')}
      AND a.ANPROVIDEDDATE >= ? AND a.ANPROVIDEDDATE <= ?
      AND a.ANPROVIDERPOSITION IN (${SKILLED})
      AND a.ANREGID IS NOT NULL AND a.ANREGID <> ''
  `;

  const anc4Sql = `
    SELECT COUNT(*) AS i19
    FROM (
      SELECT a.ANREGID
      FROM TBL_ANC a
      WHERE ${active('a', 'ANSTATUS')}
        AND a.ANPROVIDERPOSITION IN (${SKILLED})
        AND a.ANREGID IS NOT NULL AND a.ANREGID <> ''
      GROUP BY a.ANREGID
      HAVING COUNT(*) >= 4
        AND SUM(a.ANPROVIDEDDATE >= ? AND a.ANPROVIDEDDATE <= ?) > 0
    ) women
  `;

  const fpSql = `
    SELECT
      COUNT(DISTINCT IF(
        (f.FPREMOVAL IS NULL OR f.FPREMOVAL = 0)
        AND (f.FPIMP3 = 1 OR f.FPIMP4 = 1 OR f.FPIMP5 = 1 OR f.FPIUDCU = 1 OR f.FPIUDMULTI = 1),
        f.FPREGID, NULL)) AS i16,
      COUNT(DISTINCT IF(
        (f.FPREMOVAL IS NULL OR f.FPREMOVAL = 0)
        AND (f.FPCONDOMF = 1 OR f.FPDEPO = 1 OR f.FPDEPOSC = 1 OR f.FPCOC = 1 OR f.FPPOP = 1 OR f.FPEC = 1),
        f.FPREGID, NULL)) AS i17
    FROM TBL_FP f
    WHERE ${active('f', 'FPSTATUS')}
      AND f.FPPROVIDEDDATE >= ? AND f.FPPROVIDEDDATE <= ?
  `;

  const liveBaby = `CASE WHEN d.DELIBDELIOUTCOME IN (2,3,4) THEN
      1
      + IF(d.DELIBSEX2 IN (1,2) OR (d.DELIBWT2 > 0 AND d.DELIBWT2 < 20), 1, 0)
      + IF(d.DELIBSEX3 IN (1,2) OR (d.DELIBWT3 > 0 AND d.DELIBWT3 < 20), 1, 0)
    ELSE 0 END`;
  const stillBaby = `CASE WHEN d.DELIBDELIOUTCOME = 1 THEN
      1
      + IF(d.DELIBSEX2 IN (1,2) OR (d.DELIBWT2 > 0 AND d.DELIBWT2 < 20), 1, 0)
      + IF(d.DELIBSEX3 IN (1,2) OR (d.DELIBWT3 > 0 AND d.DELIBWT3 < 20), 1, 0)
    ELSE 0 END`;
  const earlyBf = `
    IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBBF1 = 1, 1, 0)
    + IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBBF2 = 1 AND (d.DELIBSEX2 IN (1,2) OR (d.DELIBWT2 > 0 AND d.DELIBWT2 < 20)), 1, 0)
    + IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBBF3 = 1 AND (d.DELIBSEX3 IN (1,2) OR (d.DELIBWT3 > 0 AND d.DELIBWT3 < 20)), 1, 0)`;
  const lbw = `
    IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBWT1 > 0 AND d.DELIBWT1 < 2.5, 1, 0)
    + IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBWT2 > 0 AND d.DELIBWT2 < 2.5, 1, 0)
    + IF(d.DELIBDELIOUTCOME IN (2,3,4) AND d.DELIBWT3 > 0 AND d.DELIBWT3 < 2.5, 1, 0)`;
  const skilled = `d.DELIPROVIDERPOSITION IN (${SKILLED})`;

  const deliverySql = `
    SELECT
      COUNT(*) AS i22,
      SUM(${liveBaby}) AS i23,
      SUM(${stillBaby}) AS i24,
      SUM(IF(${skilled}, 1, 0)) AS i25,
      SUM(IF(${skilled} AND d.DELIPLACE = 4, 1, 0)) AS i26,
      SUM(IF(${skilled} AND d.DELIPLACE IN (1,6,7), 1, 0)) AS i27,
      SUM(${earlyBf}) AS i31,
      SUM(${lbw}) AS i32
    FROM TBL_DELIVERY d
    WHERE ${active('d', 'DELISTATUS')}
      AND d.DELIPROVIDEDDATE >= ? AND d.DELIPROVIDEDDATE <= ?
  `;

  const pncSql = `
    SELECT
      COUNT(DISTINCT IF(
        p.PNPROVIDERPOSITION IN (${SKILLED})
        AND p.PNDDELI IS NOT NULL
        AND DATEDIFF(p.PNPROVIDEDDATE, p.PNDDELI) BETWEEN 0 AND 2,
        p.PNREGID, NULL)) AS i33,
      SUM(IF(
        p.PNNBC = 1
        AND p.PNDDELI IS NOT NULL
        AND DATEDIFF(p.PNPROVIDEDDATE, p.PNDDELI) BETWEEN 0 AND 2,
        1 + IF(p.PNBSEX2 IN (1,2), 1, 0) + IF(p.PNBSEX3 IN (1,2), 1, 0),
        0)) AS i35
    FROM TBL_PNC p
    WHERE ${active('p', 'PNSTATUS')}
      AND p.PNPROVIDEDDATE >= ? AND p.PNPROVIDEDDATE <= ?
  `;

  const pphSql = `
    SELECT COUNT(*) AS i34
    FROM (
      SELECT p.PNREGID AS regId
      FROM TBL_PNC p
      WHERE ${active('p', 'PNSTATUS')}
        AND p.PNPPH = 1
        AND p.PNPROVIDEDDATE >= ? AND p.PNPROVIDEDDATE <= ?
      UNION
      SELECT g.GMREGID
      FROM TBL_GM g
      WHERE ${active('g', 'GMSTATUS')}
        AND ${dxIn('g.GMDX', DX.pph)}
        AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
    ) cases
  `;

  const abortionSql = `
    SELECT COUNT(*) AS i20
    FROM (
      SELECT r.RHREGID AS regId, DATE(r.RHPROVIDEDDATE) AS serviceDate
      FROM TBL_RH r
      WHERE ${active('r', 'RHSTATUS')}
        AND r.RHPAC BETWEEN 1 AND 5
        AND r.RHPROVIDEDDATE >= ? AND r.RHPROVIDEDDATE <= ?
      UNION
      SELECT g.GMREGID, DATE(g.GMPROVIDEDDATE)
      FROM TBL_GM g
      WHERE ${active('g', 'GMSTATUS')}
        AND ${dxIn('g.GMDX', DX.abortion)}
        AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
    ) events
  `;

  const ipdAge = ageDays('i', 'IPD');
  const neonatalSql = `
    SELECT COUNT(*) AS i29
    FROM (
      SELECT d.DELIREGID AS regId
      FROM TBL_DELIVERY d
      WHERE ${active('d', 'DELISTATUS')}
        AND d.DELIBOUTCOME = 4
        AND d.DELIBDELIOUTCOME IN (2,3,4)
        AND d.DELIPROVIDEDDATE >= ? AND d.DELIPROVIDEDDATE <= ?
      UNION
      SELECT g.GMREGID
      FROM TBL_GM g
      WHERE ${active('g', 'GMSTATUS')}
        AND g.GMOUTCOME = 4
        AND ${gmAge} < 28
        AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
    ) deaths
  `;

  const u5Sql = `
    SELECT COUNT(*) AS i30
    FROM (
      SELECT g.GMREGID AS regId
      FROM TBL_GM g
      WHERE ${active('g', 'GMSTATUS')}
        AND g.GMOUTCOME = 4
        AND ${gmAge} >= 28 AND ${gmAge} < 1825
        AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
      UNION
      SELECT i.IPDREGID
      FROM TBL_IPD i
      WHERE ${active('i', 'IPDSTATUS')}
        AND i.IPDOUTCOME = 4
        AND ${ipdAge} >= 28 AND ${ipdAge} < 1825
        AND i.IPDPROVIDEDDATE >= ? AND i.IPDPROVIDEDDATE <= ?
    ) deaths
  `;

  const [
    gmRows,
    ancRows,
    anc4Rows,
    fpRows,
    deliveryRows,
    pncRows,
    pphRows,
    abortionRows,
    neonatalRows,
    u5Rows,
    maternal,
  ] = await Promise.all([
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(gmSql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(ancSql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(anc4Sql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(fpSql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(deliverySql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(pncSql, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(pphSql, ...dates, ...dates),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(
      abortionSql,
      ...dates,
      ...dates
    ),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(
      neonatalSql,
      ...dates,
      ...dates
    ),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(u5Sql, ...dates, ...dates),
    countMaternalDeaths(from, to),
  ]);

  return {
    ...rowCounts(gmRows[0]),
    ...rowCounts(ancRows[0]),
    ...rowCounts(anc4Rows[0]),
    ...rowCounts(fpRows[0]),
    ...rowCounts(deliveryRows[0]),
    ...rowCounts(pncRows[0]),
    ...rowCounts(pphRows[0]),
    ...rowCounts(abortionRows[0]),
    ...rowCounts(neonatalRows[0]),
    ...rowCounts(u5Rows[0]),
    i28: maternal,
  };
}

export type MonthlyIndicatorPoint = {
  month: string;
  visits: number;
  anc: number;
  deliveries: number;
  liveBirths: number;
  imci: number;
};

const monthLabels = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function monthKeys(from: string, to: string) {
  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);
  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);
  const keys: string[] = [];
  while (cursor <= last && keys.length < 36) {
    const month = String(cursor.getMonth() + 1).padStart(2, '0');
    keys.push(`${cursor.getFullYear()}-${month}`);
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return keys;
}

function labelMonth(key: string) {
  const [year, month] = key.split('-');
  return `${monthLabels[Number(month) - 1]} ${year.slice(2)}`;
}

export async function getIndicatorMonthly(from: string, to: string) {
  const gmAge = ageDays('g', 'GM');
  const imci = `g.GMGMTYPE = 2 AND ${gmAge} < 1825`;
  const dates = [from, to];
  const liveBaby = `CASE WHEN d.DELIBDELIOUTCOME IN (2,3,4) THEN
      1
      + IF(d.DELIBSEX2 IN (1,2) OR (d.DELIBWT2 > 0 AND d.DELIBWT2 < 20), 1, 0)
      + IF(d.DELIBSEX3 IN (1,2) OR (d.DELIBWT3 > 0 AND d.DELIBWT3 < 20), 1, 0)
    ELSE 0 END`;

  const [gmRows, ancRows, deliveryRows] = await Promise.all([
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(
      `SELECT DATE_FORMAT(g.GMPROVIDEDDATE, '%Y-%m') AS monthKey,
              COUNT(*) AS visits,
              SUM(IF(${imci}, 1, 0)) AS imci
       FROM TBL_GM g
       WHERE ${active('g', 'GMSTATUS')}
         AND g.GMPROVIDEDDATE >= ? AND g.GMPROVIDEDDATE <= ?
       GROUP BY monthKey`,
      ...dates
    ),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(
      `SELECT DATE_FORMAT(a.ANPROVIDEDDATE, '%Y-%m') AS monthKey,
              COUNT(*) AS anc
       FROM TBL_ANC a
       WHERE ${active('a', 'ANSTATUS')}
         AND a.ANPROVIDEDDATE >= ? AND a.ANPROVIDEDDATE <= ?
       GROUP BY monthKey`,
      ...dates
    ),
    prisma.$queryRawUnsafe<Record<string, unknown>[]>(
      `SELECT DATE_FORMAT(d.DELIPROVIDEDDATE, '%Y-%m') AS monthKey,
              COUNT(*) AS deliveries,
              SUM(${liveBaby}) AS liveBirths
       FROM TBL_DELIVERY d
       WHERE ${active('d', 'DELISTATUS')}
         AND d.DELIPROVIDEDDATE >= ? AND d.DELIPROVIDEDDATE <= ?
       GROUP BY monthKey`,
      ...dates
    ),
  ]);

  const byMonth = new Map<string, MonthlyIndicatorPoint>();
  for (const key of monthKeys(from, to)) {
    byMonth.set(key, {
      month: labelMonth(key),
      visits: 0,
      anc: 0,
      deliveries: 0,
      liveBirths: 0,
      imci: 0,
    });
  }

  const apply = (
    rows: Record<string, unknown>[],
    fields: (keyof MonthlyIndicatorPoint)[]
  ) => {
    for (const row of rows) {
      const key = String(row.monthKey ?? '');
      const point = byMonth.get(key);
      if (!point) continue;
      for (const field of fields) {
        if (field === 'month') continue;
        point[field] = num(row[field]);
      }
    }
  };

  apply(gmRows, ['visits', 'imci']);
  apply(ancRows, ['anc']);
  apply(deliveryRows, ['deliveries', 'liveBirths']);
  return [...byMonth.values()];
}

async function countMaternalDeaths(from: string, to: string) {
  try {
    const rows = await prisma.$queryRawUnsafe<{ i28: unknown }[]>(
      `SELECT COUNT(*) AS i28
       FROM MDSRReport
       WHERE deathDate >= ? AND deathDate < DATE_ADD(?, INTERVAL 1 DAY)`,
      from,
      to
    );
    return num(rows[0]?.i28);
  } catch {
    return 0;
  }
}
