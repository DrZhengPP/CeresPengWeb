import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ client: string; name: string }> }
) {
  const { client, name } = await params;
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('client', client)
      .input('name', name)
      .query(
        'SELECT date FROM CeresPengSchema.downloads WHERE client = @client AND name = @name ORDER BY date DESC'
      );
    const dates: string[] = result.recordset.map((r: { date: Date }) => {
      const d = new Date(r.date);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    });
    return NextResponse.json(dates);
  } catch (err) {
    console.error('SQL error:', err);
    return NextResponse.json({ error: 'Failed to fetch dates' }, { status: 500 });
  }
}
