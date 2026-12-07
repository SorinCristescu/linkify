import type { ComponentType } from "react";
import { LinkEditor } from "./link/editor";
import type { BlockType, EditorProps } from "./types";

/** Import only from client editor UI; never from the public page. */
export const editors: Partial<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Record<BlockType, ComponentType<EditorProps<any>>>
> = { link: LinkEditor };
