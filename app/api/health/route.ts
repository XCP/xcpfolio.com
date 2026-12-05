import { NextResponse } from 'next/server';
import { counterpartyRead } from '@/lib/counterparty-read';

export async function GET() {
  let apiStatus = 'unhealthy';
  try {
    const response = await counterpartyRead('https://api.counterparty.io:4000/v2/', {
      signal: AbortSignal.timeout(5000)
    });
    const body = response.ok ? await response.json() : null;
    apiStatus = body?.result?.server_ready === true ? 'healthy' : 'degraded';
  } catch {
    apiStatus = 'unhealthy';
  }

  const health = {
    status: apiStatus,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    services: {
      api: apiStatus,
      database: 'healthy', // We don't have a DB, but this is where you'd check it
    }
  };

  return NextResponse.json(health, {
    status: apiStatus === 'healthy' ? 200 : 503,
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    }
  });
}
