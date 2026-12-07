import type { BlockRow } from "@/blocks/types";

let n = 0;
export const row = (over: Partial<BlockRow> = {}): BlockRow => ({
  id: `b${n++}`,
  profile_id: "p1",
  tab_id: null,
  parent_folder_id: null,
  type: "link",
  layout: "list",
  title: "Site",
  url: "https://example.com",
  thumbnail_url: null,
  animation: null,
  config: {},
  schedule: {},
  position: 0,
  is_active: true,
  created_at: "2026-12-07T00:00:00Z",
  ...over,
});
