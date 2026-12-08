import { NextResponse } from 'next/server';

const TIP_SOURCES = [
  'https://mempool.space/api/blocks/tip/height',
  'https://api.counterparty.io:3000/blocks/tip/height',
];

async function fetchTipHeight(): Promise<number> {
  let lastError: unknown;
  for (const url of TIP_SOURCES) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(4000),
        next: { revalidate: 600 },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const height = Number(await response.text());
      if (Number.isSafeInteger(height) && height > 0) return height;
      throw new Error('Invalid block height');
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError ?? new Error('Failed to fetch block height');
}

export async function GET() {
  try {
    const blockHeight = await fetchTipHeight();

    return NextResponse.json(
      {
        success: true,
        blockHeight,
      },
      {
        headers: {
          'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=600',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching block height:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch block height',
      },
      {
        status: 500,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}