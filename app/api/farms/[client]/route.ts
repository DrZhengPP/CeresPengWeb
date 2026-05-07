import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ client: string }> }
) {
  const { client } = await params;
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('client', client)
      .query(
        "SELECT name FROM CeresPengSchema.clients WHERE client = @client AND status = 'active' ORDER BY name"
      );
    return NextResponse.json(result.recordset.map((r: { name: string }) => r.name));
  } catch (err) {
    console.error('SQL error:', err);
    return NextResponse.json({ error: 'Failed to fetch farms' }, { status: 500 });
  }
}
