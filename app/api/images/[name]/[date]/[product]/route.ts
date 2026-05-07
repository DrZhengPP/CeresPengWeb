import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { BlobServiceClient } from '@azure/storage-blob';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string; date: string; product: string }> }
) {
  const { name, date, product } = await params;

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('name', name)
      .query(
        "SELECT container_name, blob_name FROM CeresPengSchema.clients WHERE name = @name AND status = 'active'"
      );

    if (result.recordset.length === 0) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const { container_name, blob_name } = result.recordset[0];

    // Convert YYYY-MM-DD → YYYYMMDD for blob path
    const dateFolder = date.replace(/-/g, '');

    const blobService = BlobServiceClient.fromConnectionString(process.env.VulcanBlob!);
    const containerClient = blobService.getContainerClient(container_name);

    // Discover the Sentinel hash subfolder
    const outputPrefix = `${blob_name}/output/${name}/${dateFolder}/`;
    let hashFolder = '';
    for await (const blob of containerClient.listBlobsFlat({ prefix: outputPrefix })) {
      const rel = blob.name.slice(outputPrefix.length);
      const firstSegment = rel.split('/')[0];
      if (firstSegment) {
        hashFolder = firstSegment;
        break;
      }
    }

    if (!hashFolder) {
      return NextResponse.json([]);
    }

    // List PNGs in the product subfolder
    const productPrefix = `${outputPrefix}${hashFolder}/${product}/`;
    const images: { label: string; url: string }[] = [];

    for await (const blob of containerClient.listBlobsFlat({ prefix: productPrefix })) {
      if (!blob.name.endsWith('.png')) continue;

      const fileName = blob.name.split('/').pop()!;
      const stem = fileName.slice(0, -4); // remove .png

      // Extract polygon label from filename
      let label: string;
      if (product === 'Raw' || product === 'Change') {
        label = stem;
      } else {
        // e.g. "blok_1_NDVI" → "blok_1"
        label = stem.slice(0, -(product.length + 1));
      }

      const url =
        `/api/blob-proxy?container=${encodeURIComponent(container_name)}` +
        `&path=${encodeURIComponent(blob.name)}`;

      images.push({ label, url });
    }

    return NextResponse.json(images);
  } catch (err) {
    console.error('Error fetching images:', err);
    return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 });
  }
}
