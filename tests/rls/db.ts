import { randomUUID } from "node:crypto";
import pg from "pg";

// Direct Postgres connection to the linkify-dev project (never prod).
try {
  process.loadEnvFile(".env.local");
} catch {}
export const DATABASE_URL = process.env.DATABASE_URL;

export const USERS = {
  a: "test_user_a", // owns Profile A
  b: "test_user_b", // owns Profile B
  c: "test_user_c", // Collaborator (editor) on Profile A
} as const;

type Ids = ReturnType<typeof newIds>;
const newIds = () => ({
  accountA: randomUUID(),
  accountB: randomUUID(),
  accountC: randomUUID(),
  profileA: randomUUID(),
  profileB: randomUUID(),
  tabA: randomUUID(),
  tabB: randomUUID(),
  blockA: randomUUID(),
  blockB: randomUUID(),
  qrA: randomUUID(),
  qrB: randomUUID(),
  keyA: randomUUID(),
  keyB: randomUUID(),
});

export type Db = {
  ids: Ids;
  /** Act as a Clerk user (authenticated role + JWT claims), or as anon. */
  as: (who: keyof typeof USERS | "anon") => Promise<void>;
  rows: <T = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ) => Promise<T[]>;
  /** True if the statement errors or affects no rows (RLS filtered it out). */
  denied: (sql: string, params?: unknown[]) => Promise<boolean>;
};

/**
 * Runs `fn` inside a transaction that is ALWAYS rolled back, with fixtures
 * for two Accounts (A, B) and a Collaborator (C) seeded as the postgres role.
 */
export async function withFixtures(fn: (db: Db) => Promise<void>) {
  const client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  const ids = newIds();
  try {
    await client.query("begin");
    await seed(client, ids);
    let n = 0;
    await fn({
      ids,
      async as(who) {
        await client.query("reset role");
        await client.query(
          `set local role ${who === "anon" ? "anon" : "authenticated"}`,
        );
        const claims =
          who === "anon" ? {} : { sub: USERS[who], role: "authenticated" };
        await client.query(
          "select set_config('request.jwt.claims', $1, true)",
          [JSON.stringify(claims)],
        );
      },
      async rows(sql, params) {
        return (await client.query(sql, params)).rows;
      },
      async denied(sql, params) {
        const sp = `sp${n++}`;
        await client.query(`savepoint ${sp}`);
        try {
          const res = await client.query(sql, params);
          return res.rowCount === 0;
        } catch {
          return true;
        } finally {
          await client.query(`rollback to savepoint ${sp}`);
        }
      },
    });
  } finally {
    await client.query("rollback");
    await client.end();
  }
}

async function seed(c: pg.Client, ids: Ids) {
  const tag = ids.profileA.slice(0, 8);
  await c.query(
    `insert into accounts (id, clerk_id, email) values
       ($1, $4, 'a@test.dev'), ($2, $5, 'b@test.dev'), ($3, $6, 'c@test.dev')`,
    [ids.accountA, ids.accountB, ids.accountC, USERS.a, USERS.b, USERS.c],
  );
  // Owner memberships are created by the profiles_add_owner trigger.
  await c.query(
    `insert into profiles (id, account_id, username) values ($1, $2, $3), ($4, $5, $6)`,
    [
      ids.profileA,
      ids.accountA,
      `rls-a-${tag}`,
      ids.profileB,
      ids.accountB,
      `rls-b-${tag}`,
    ],
  );
  await c.query(
    `insert into profile_members (profile_id, clerk_id, role) values ($1, $2, 'editor')`,
    [ids.profileA, USERS.c],
  );
  await c.query(
    `insert into profile_tabs (id, profile_id, title, slug, position) values
       ($1, $2, 'A', 'a', 0), ($3, $4, 'B', 'b', 0)`,
    [ids.tabA, ids.profileA, ids.tabB, ids.profileB],
  );
  await c.query(
    `insert into blocks (id, profile_id, type, title, position) values
       ($1, $2, 'link', 'A', 0), ($3, $4, 'link', 'B', 0)`,
    [ids.blockA, ids.profileA, ids.blockB, ids.profileB],
  );
  await c.query(
    `insert into qr_codes (id, profile_id, short_code, destination_url) values
       ($1, $2, $3, 'https://a.test'), ($4, $5, $6, 'https://b.test')`,
    [ids.qrA, ids.profileA, `qa${tag}`, ids.qrB, ids.profileB, `qb${tag}`],
  );
  await c.query(
    `insert into audience_leads (profile_id, email) values ($1, 'x@a.test'), ($2, 'x@b.test')`,
    [ids.profileA, ids.profileB],
  );
  await c.query(
    `insert into analytics_events (profile_id, event_type) values ($1, 'page_view'), ($2, 'page_view')`,
    [ids.profileA, ids.profileB],
  );
  await c.query(
    `insert into api_keys (id, account_id, key_hash) values ($1, $2, $3), ($4, $5, $6)`,
    [
      ids.keyA,
      ids.accountA,
      `hash-a-${tag}`,
      ids.keyB,
      ids.accountB,
      `hash-b-${tag}`,
    ],
  );
}
