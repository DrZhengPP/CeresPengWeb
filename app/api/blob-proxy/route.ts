import { NextRequest, NextResponse } from 'next/server';
import { BlobServiceClient } from '@azure/storage-blob';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const container = searchParams.get('container');
  const path = searchParams.get('path');

  if (!container || !path) {
    return NextResponse.json({ error: 'Missing container or path' }, { status: 400 });
  }

  try {
    const blobService = BlobServiceClient.fromConnectionString(process.env.VulcanBlob!);
    const containerClient = blobService.getContainerClient(container);
    const buffer = await containerClient.getBlobClient(path).downloadToBuffer();

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err) {
    console.error('Blob proxy error:', err);
    return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
  }
}

// This is a webapp developed by Dr ZhengPengPeng
