import { describe, expect, test } from "vitest";
import { DATABASE_URL, withFixtures } from "./db";

// Profile-scoped tables seeded with one row per Profile (A and B).
const PROFILE_TABLES = [
  "profile_tabs",
  "blocks",
  "qr_codes",
  "audience_leads",
  "analytics_events",
] as const;

describe.skipIf(!DATABASE_URL)("RLS (ADR-0001/0002)", () => {
  test("Accounts only see their own account, profiles and keys", () =>
    withFixtures(async (db) => {
      await db.as("a");
      expect(await db.rows("select id from accounts")).toEqual([
        { id: db.ids.accountA },
      ]);
      expect(await db.rows("select id from profiles")).toEqual([
        { id: db.ids.profileA },
      ]);
      expect(await db.rows("select id from api_keys")).toEqual([
        { id: db.ids.keyA },
      ]);
    }));

  test.each(PROFILE_TABLES)("%s: A sees only A's rows, B only B's", (table) =>
    withFixtures(async (db) => {
      for (const [who, profile] of [
        ["a", db.ids.profileA],
        ["b", db.ids.profileB],
      ] as const) {
        await db.as(who);
        const rows = await db.rows<{ profile_id: string }>(
          `select profile_id from ${table}`,
        );
        expect(rows.map((r) => r.profile_id)).toEqual([profile]);
      }
    }),
  );

  test("A cannot read, change, delete or inject into B's profile", () =>
    withFixtures(async (db) => {
      const { blockA, blockB, profileB } = db.ids;
      await db.as("a");
      expect(
        await db.denied("update blocks set title = 'x' where id = $1", [
          blockB,
        ]),
      ).toBe(true);
      expect(
        await db.denied("delete from blocks where id = $1", [blockB]),
      ).toBe(true);
      expect(
        await db.denied("update profiles set bio = 'x' where id = $1", [
          profileB,
        ]),
      ).toBe(true);
      expect(
        await db.denied("delete from profiles where id = $1", [profileB]),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into blocks (profile_id, type, position) values ($1, 'link', 1)",
          [profileB],
        ),
      ).toBe(true);
      // Moving own content into another Profile is blocked by WITH CHECK.
      expect(
        await db.denied("update blocks set profile_id = $1 where id = $2", [
          profileB,
          blockA,
        ]),
      ).toBe(true);
    }));

  test("Collaborator edits Profile A content but nothing owner-only", () =>
    withFixtures(async (db) => {
      const { profileA, profileB, blockA } = db.ids;
      await db.as("c");
      expect(await db.rows("select id from profiles")).toEqual([
        { id: profileA },
      ]);
      expect(await db.rows("select id from api_keys")).toEqual([]);
      expect(
        await db.denied("update blocks set title = 'edited' where id = $1", [
          blockA,
        ]),
      ).toBe(false);
      expect(
        await db.denied(
          "insert into blocks (profile_id, type, position) values ($1, 'link', 1)",
          [profileA],
        ),
      ).toBe(false);
      expect(
        await db.denied("update profiles set bio = 'hi' where id = $1", [
          profileA,
        ]),
      ).toBe(false);
      // Owner-only actions
      expect(
        await db.denied("delete from profiles where id = $1", [profileA]),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into profile_members (profile_id, clerk_id, role) values ($1, 'someone', 'editor')",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.rows("select id from profiles where id = $1", [profileB]),
      ).toEqual([]);
    }));

  test("Membership: owner adds/removes editors; owner row is untouchable", () =>
    withFixtures(async (db) => {
      const { profileA, profileB } = db.ids;
      await db.as("a");
      expect(
        await db.denied(
          "insert into profile_members (profile_id, clerk_id, role) values ($1, 'new_editor', 'editor')",
          [profileA],
        ),
      ).toBe(false);
      expect(
        await db.denied(
          "insert into profile_members (profile_id, clerk_id, role) values ($1, 'second_owner', 'owner')",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into profile_members (profile_id, clerk_id, role) values ($1, 'intruder', 'editor')",
          [profileB],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "delete from profile_members where profile_id = $1 and role = 'owner'",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "update profile_members set profile_id = $1 where profile_id = $2",
          [profileB, profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "delete from profile_members where profile_id = $1 and clerk_id = 'test_user_c'",
          [profileA],
        ),
      ).toBe(false);
    }));

  test("Protected columns: badge, ownership, domain and plan can't be self-set", () =>
    withFixtures(async (db) => {
      const { profileA, accountA, accountB } = db.ids;
      await db.as("a");
      expect(
        await db.denied(
          "update profiles set is_verified = true where id = $1",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied("update profiles set account_id = $1 where id = $2", [
          accountB,
          profileA,
        ]),
      ).toBe(true);
      expect(
        await db.denied(
          "update profiles set custom_domain = 'x.com' where id = $1",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied("update accounts set plan_tier = 'pro' where id = $1", [
          accountA,
        ]),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into profiles (account_id, username, is_verified) values ($1, 'rls-badge', true)",
          [accountA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into profiles (account_id, username, custom_domain) values ($1, 'rls-dom', 'victim.com')",
          [accountA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into profiles (account_id, username) values ($1, 'rls-foreign')",
          [accountB],
        ),
      ).toBe(true);
    }));

  test("Visitor data (leads, events) is insert-only via service role", () =>
    withFixtures(async (db) => {
      const { profileA } = db.ids;
      await db.as("a");
      expect(
        await db.denied(
          "insert into audience_leads (profile_id, email) values ($1, 'x@y.z')",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied(
          "insert into analytics_events (profile_id, event_type) values ($1, 'page_view')",
          [profileA],
        ),
      ).toBe(true);
      expect(
        await db.denied("delete from audience_leads where profile_id = $1", [
          profileA,
        ]),
      ).toBe(false);
    }));

  test("anon sees nothing on any table", () =>
    withFixtures(async (db) => {
      await db.as("anon");
      for (const table of [
        "accounts",
        "profiles",
        "profile_members",
        "api_keys",
        ...PROFILE_TABLES,
      ]) {
        expect(await db.rows(`select 1 from ${table}`), table).toEqual([]);
      }
    }));
});
