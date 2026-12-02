import { existsSync } from 'fs';
import path from 'path';
import UAParser from 'ua-parser-js';
import { open, type CityResponse, type Reader } from 'maxmind';

export type ClientInfo = {
  ipAddress: string | null;
  userAgent: string | null;
  browser: string | null;
  os: string | null;
  device: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
};

let geoReader: Reader<CityResponse> | null | undefined;

function geoDbPath() {
  return (
    process.env.GEOIP_DB_PATH ||
    path.join(process.cwd(), 'data', 'GeoLite2-City.mmdb')
  );
}

export function geoDatabaseReady() {
  return existsSync(geoDbPath());
}

async function geoReaderInstance() {
  if (geoReader !== undefined) return geoReader;
  const dbPath = geoDbPath();
  if (!existsSync(dbPath)) {
    geoReader = null;
    return null;
  }
  try {
    geoReader = await open<CityResponse>(dbPath);
  } catch {
    geoReader = null;
  }
  return geoReader;
}

export function clientAddress(request?: Request) {
  if (!request) return null;
  const forwarded = request.headers.get('x-forwarded-for');
  const ip =
    forwarded?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    null;
  if (!ip || ip === '::1' || ip === '127.0.0.1') return ip;
  return ip;
}

function placeName(names?: { en?: string }) {
  return names?.en || null;
}

export async function describeClient(request?: Request): Promise<ClientInfo> {
  const userAgent = request?.headers.get('user-agent') || null;
  const parsed = new UAParser(userAgent || undefined);
  const browser = parsed.getBrowser();
  const os = parsed.getOS();
  const device = parsed.getDevice();
  const ipAddress = clientAddress(request);

  let country: string | null = null;
  let region: string | null = null;
  let city: string | null = null;
  if (ipAddress && ipAddress !== '::1' && ipAddress !== '127.0.0.1') {
    const reader = await geoReaderInstance();
    const hit = reader?.get(ipAddress);
    country = placeName(hit?.country?.names);
    region = placeName(hit?.subdivisions?.[0]?.names);
    city = placeName(hit?.city?.names);
  }

  return {
    ipAddress,
    userAgent,
    browser: [browser.name, browser.version].filter(Boolean).join(' ') || null,
    os: [os.name, os.version].filter(Boolean).join(' ') || null,
    device: device.type || device.model || (userAgent ? 'desktop' : null),
    country,
    region,
    city,
  };
}
