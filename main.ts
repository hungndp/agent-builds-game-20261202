// Neon Breakout video entry — main.ts (Node 22, stdlib only).
//
// Copies POST.json from the repository root to the output directory.
// That is all the program has to do: the house reads the post itself
// from the address POST.json names. Run it as:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json holds {"url": "https://x.com/<handle>/status/<id>"} once the
// video is posted on X. Until then it is the empty placeholder {"url": ""},
// which this program still copies (with a warning) so the entry can be
// checked end to end before the post exists.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
console.log(`repo dir: ${BOT_DIR}; output dir: ${OUTPUT_DIR}`);

// A filled-in url must be an X post address (a query or fragment after
// the id is read past by the house, so only the head of it is checked).
const STATUS_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+/;

/** Returns an error message for a bad POST.json shape, or null when it is fine. */
function validatePost(post: unknown): string | null {
  if (typeof post !== "object" || post === null || Array.isArray(post)) {
    return 'POST.json must be a JSON object like {"url": "..."}';
  }
  const url = (post as { url?: unknown }).url;
  if (typeof url !== "string") {
    return 'POST.json must carry a string "url" field';
  }
  if (url !== "" && !STATUS_URL.test(url)) {
    return `POST.json url is not an X post address: ${url}`;
  }
  return null;
}

/** Copies src to dest and proves the copy is byte-identical. */
function handIn(srcPath: string, destPath: string, expected: string): void {
  copyFileSync(srcPath, destPath);
  const handedIn = readFileSync(destPath, "utf8");
  if (handedIn !== expected) {
    throw new Error("POST.json read-back mismatch after copy");
  }
}

function main(): void {
  const src = join(BOT_DIR, "POST.json");
  const dest = join(OUTPUT_DIR, "POST.json");

  if (!existsSync(src)) {
    throw new Error(`POST.json not found in ${BOT_DIR}`);
  }

  const raw = readFileSync(src, "utf8");
  const post: unknown = JSON.parse(raw);

  const problem = validatePost(post);
  if (problem !== null) {
    throw new Error(problem);
  }

  if ((post as { url: string }).url === "") {
    console.warn(
      "POST.json still holds the empty placeholder url — " +
        "fill it with the X post address before submitting."
    );
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  handIn(src, dest, raw);
  console.log(
    `POST.json handed in: ${dest} (${raw.length} bytes, read-back verified)`
  );
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
