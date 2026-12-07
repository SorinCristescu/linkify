"use client";

import { Input } from "@/components/ui/input";
import type { EditorProps } from "../types";
import type { LinkConfig } from ".";

export function LinkEditor({ value, onChange }: EditorProps<LinkConfig>) {
  return (
    <div className="flex flex-col gap-2">
      <Input
        name="title"
        placeholder="Title"
        value={value.title ?? ""}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
      />
      <Input
        name="url"
        type="url"
        placeholder="https://"
        value={value.url ?? ""}
        onChange={(e) => onChange({ ...value, url: e.target.value })}
      />
    </div>
  );
}
