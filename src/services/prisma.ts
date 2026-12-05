import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    // pg has no connect timeout by default; Prisma 6 used 5s
    connectionTimeoutMillis: 5_000,
});

export const prisma = new PrismaClient({
    adapter,
    // log: ["error", "info", "query", "warn"],
});
