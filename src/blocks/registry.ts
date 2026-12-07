import { linkBlock } from "./link";
import { createRegistry } from "./types";

/** Server render registry. Editors live in ./editor-registry (client only). */
export const registry = createRegistry([linkBlock]);
