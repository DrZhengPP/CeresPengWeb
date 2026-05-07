import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET() {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      "SELECT DISTINCT client FROM CeresPengSchema.clients WHERE status = 'active' ORDER BY client"
    );
    return NextResponse.json(result.recordset.map((r: { client: string }) => r.client));
  } catch (err) {
    console.error('SQL error:', err);
    return NextResponse.json({ error: 'Failed to fetch clients' }, { status: 500 });
  }
}
