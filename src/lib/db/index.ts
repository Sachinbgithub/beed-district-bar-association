import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

/**
 * Supabase transaction pooler (6543 / pgbouncer) cannot absorb many Prisma
 * clients with the default pool size (~num_cpus*2+1). Keep the client pool
 * small and reuse one instance across Turbopack HMR reloads.
 */
function withPoolParams(url: string) {
  if (!url) return url;
  if (url.includes("connection_limit=")) return url;
  const join = url.includes("?") ? "&" : "?";
  return `${url}${join}connection_limit=5&pool_timeout=30`;
}

function createPrismaClient() {
  return new PrismaClient({
    datasources: {
      db: {
        url: withPoolParams(process.env.DATABASE_URL ?? ""),
      },
    },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
