// Banana cake v3 entrypoint.
//
// Why paths are resolved this way:
// - The grader runs `node /bot/main.ts` with cwd `/`, so a relative path
//   like 'entry.txt' would resolve against `/` and crash with ENOENT.
//   botDir is therefore derived from this file's own location
//   (fileURLToPath + dirname(import.meta.url)), with MAKEFUN_BOT_DIR
//   as an explicit override when the harness provides one.
// - The grader mounts the repo read-only, so writing to `./out` inside
//   the repo would fail. outDir is an absolute path from
//   MAKEFUN_OUTPUT_DIR, defaulting to "/output".
// The program only copies entry.txt byte-for-byte into the output dir;
// it never parses, trims, or rewrites the recipe, so what the judge
// reads is exactly what is committed here.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, 'entry.txt'), join(outDir, 'entry.txt'));
console.log('entry written to ' + join(outDir, 'entry.txt'));
