// Boost X entry program (Node 22, standard library only).
// The posts themselves are the entry; POSTS.json lists their addresses.
// This program validates that list and copies it to the output directory
// so the grader can read it. Deterministic: same input, same bytes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(sourceDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw);
if (!data || !Array.isArray(data.posts)) {
  console.error('POSTS.json must hold a posts list');
  process.exit(1);
}
const pattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (data.posts.length < 1 || data.posts.length > 4) {
  console.error('posts list must name 1 to 4 posts');
  process.exit(1);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !pattern.test(post)) {
    console.error('bad post address: ' + String(post));
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
const unique = new Set(data.posts);
console.log('wrote POSTS.json: ' + unique.size + ' unique posts of ' + data.posts.length + ' listed');
