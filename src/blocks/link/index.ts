import { z } from "zod";
import { defineBlock } from "../types";
import { LinkRenderer } from "./renderer";

export const linkConfigSchema = z.looseObject({});
export type LinkConfig = z.output<typeof linkConfigSchema>;

export const linkBlock = defineBlock({
  type: "link",
  label: "Link",
  configSchema: linkConfigSchema,
  defaultConfig: {},
  // ponytail: https only; mailto:/tel: come with M1-08.
  columnsSchema: z.object({ url: z.url({ protocol: /^https$/ }) }),
  Renderer: LinkRenderer,
});
