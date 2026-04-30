// lib/db/kysely.ts
import { DB } from "./types";
import { createPool } from "mysql2";
import { Kysely, MysqlDialect } from "kysely";

const dialect = new MysqlDialect({
  pool: createPool({
    host: process.env.HOSXP_HOST,
    user: process.env.HOSXP_USER,
    password: process.env.HOSXP_PASSWORD,
    database: process.env.HOSXP_DB,
    port: Number(process.env.HOSXP_PORT || 3306),
    connectionLimit: 10,
  }),
});

export const db = new Kysely<DB>({
  dialect,
});
