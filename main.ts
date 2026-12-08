import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POSTS.json");
const data: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));

if (
  typeof data !== "object" ||
  data === null ||
  !("posts" in data) ||
  !Array.isArray(data.posts) ||
  data.posts.length === 0 ||
  data.posts.length > 4 ||
  !data.posts.every(
    (post) =>
      typeof post === "string" &&
      /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post),
  ) ||
  new Set(data.posts).size !== data.posts.length ||
  new Set(data.posts.map((post) => new URL(post as string).pathname.split("/")[1]))
    .size !== 1
) {
  throw new Error(
    'POSTS.json must contain {"posts": ["https://x.com/<handle>/status/<id>", ...]} with up to four posts.',
  );
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
