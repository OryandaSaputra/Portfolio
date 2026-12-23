import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { getDatabaseUrl } from "./env";

function createDatabaseClient() {
  const sql = neon(getDatabaseUrl());

  return drizzle({ client: sql });
}

type DatabaseClient = ReturnType<typeof createDatabaseClient>;

let databaseClient: DatabaseClient | null = null;

export function getDb(): DatabaseClient {
  if (!databaseClient) {
    databaseClient = createDatabaseClient();
  }

  return databaseClient;
}

export const db: DatabaseClient = new Proxy({} as DatabaseClient, {
  get(target, property) {
    if (property === "then") {
      return undefined;
    }

    if (Object.prototype.hasOwnProperty.call(target, property)) {
      return Reflect.get(target, property);
    }

    const instance = getDb();
    const value = Reflect.get(instance, property, instance);

    return typeof value === "function" ? value.bind(instance) : value;
  },
});
