import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

const PRODUCT_COLUMNS = ['Raw', 'NDVI', 'NDVI_norm', 'GNDVI', 'GNDVI_norm', 'NDRE', 'NDRE_norm', 'NDMI', 'NDMI_norm', 'Change'];

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ client: string; name: string; date: string }> }
) {
  const { client, name, date } = await params;
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('client', client)
      .input('name', name)
      .input('date', date)
      .query(
        `SELECT ${PRODUCT_COLUMNS.join(', ')} FROM CeresPengSchema.downloads WHERE client = @client AND name = @name AND CAST(date AS DATE) = @date`
      );

    if (result.recordset.length === 0) {
      return NextResponse.json([]);
    }

    const row = result.recordset[0];
    const available = PRODUCT_COLUMNS.filter((col) => row[col] === true);
    return NextResponse.json(available);
  } catch (err) {
    console.error('SQL error:', err);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
