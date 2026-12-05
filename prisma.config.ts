import { defineConfig } from 'prisma/config';

// Prisma 7 no longer loads .env automatically. Load it for local CLI use if present;
// in Docker the variables come from the container environment instead.
try {
    process.loadEnvFile();
} catch {
    // no .env file
}

export default defineConfig({
    schema: 'prisma/schema.prisma',
    datasource: {
        // process.env rather than env() so `prisma generate` works without a database URL (e.g. Docker build)
        url: process.env.DATABASE_URL,
    },
});
