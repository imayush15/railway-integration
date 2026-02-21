import { Client } from 'pg';

const client = new Client({
  host: 'localhost',
  port: 5432,
  user: 'ayush',
  password: '1501',
  database: 'bankdb',
});

export async function connectDB(): Promise<void> {
  try {
    await client.connect();
    console.log('✅ Connected to PostgreSQL');
  } catch (err) {
    console.error('❌ Failed to connect to PostgreSQL:', err);
    process.exit(1);
  }
}

export async function disconnectDB(): Promise<void> {
  await client.end();
  console.log('🔌 Disconnected from PostgreSQL');
}

export default client;
