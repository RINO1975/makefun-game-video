import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const source = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot', 'POST.json');
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const raw = readFileSync(source);
const post = JSON.parse(raw.toString('utf8'));
if (post === null || typeof post !== 'object' || Array.isArray(post) ||
    typeof post.url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\//.test(post.url)) {
  throw new Error('POST.json requires a url beginning with https://x.com/ or https://twitter.com/');
}
mkdirSync(destination, { recursive: true });
copyFileSync(source, resolve(destination, 'POST.json'));
