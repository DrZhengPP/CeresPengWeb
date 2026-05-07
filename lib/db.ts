import sql from 'mssql';

const config: sql.config = {
  server: process.env.SQLServer!,
  database: process.env.SQLDB!,
  user: process.env.SQLUsername!,
  password: process.env.SQLPassword!,
  port: 1433,
  options: {
    encrypt: true,
    trustServerCertificate: false,
  },
};

let pool: sql.ConnectionPool | null = null;

const RETRIES = 5;
const RETRY_DELAY_MS = 10000;

export async function getPool(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) return pool;
  let lastError: unknown;
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    try {
      pool = await sql.connect(config);
      return pool;
    } catch (err) {
      lastError = err;
      console.warn(`SQL connection attempt ${attempt}/${RETRIES} failed. Retrying in ${RETRY_DELAY_MS / 1000}s...`);
      if (attempt < RETRIES) await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
    }
  }
  throw lastError;
}
