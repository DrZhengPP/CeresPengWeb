import { NextRequest, NextResponse } from 'next/server';
import { BlobServiceClient } from '@azure/storage-blob';
import { getPool } from '@/lib/db';
import * as shapefile from 'shapefile';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;

  try {
    // Look up client record
    const pool = await getPool();
    const result = await pool
      .request()
      .input('name', name)
      .query(
        "SELECT container_name, blob_name, shape_name, polygon_id FROM CeresPengSchema.clients WHERE name = @name AND status = 'active'"
      );

    if (result.recordset.length === 0) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const { container_name, blob_name, shape_name, polygon_id } = result.recordset[0];
    const blobServiceClient = BlobServiceClient.fromConnectionString(process.env.VulcanBlob!);
    const containerClient = blobServiceClient.getContainerClient(container_name);

    const shpPath = `${blob_name}/input/${name}/shape_file/${shape_name}.shp`;
    const dbfPath = `${blob_name}/input/${name}/shape_file/${shape_name}.dbf`;

    // Download .shp and .dbf in parallel
    const [shpBuffer, dbfBuffer] = await Promise.all([
      containerClient.getBlobClient(shpPath).downloadToBuffer(),
      containerClient.getBlobClient(dbfPath).downloadToBuffer(),
    ]);

    // Parse shapefile to GeoJSON
    const source = await shapefile.open(
      shpBuffer.buffer as ArrayBuffer,
      dbfBuffer.buffer as ArrayBuffer
    );

    const features: object[] = [];
    let result2 = await source.read();
    while (!result2.done) {
      features.push(result2.value);
      result2 = await source.read();
    }

    const geojson = {
      type: 'FeatureCollection',
      features,
      polygon_id,
    };

    return NextResponse.json(geojson);
  } catch (err) {
    console.error('Shapefile error:', err);
    return NextResponse.json({ error: 'Failed to load shapefile' }, { status: 500 });
  }
}
