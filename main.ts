// Boost X Daily 20261223-2000 entry program (Node 22, standard library only).
// The scored entry is the set of quote posts listed in POSTS.json, each one
// answering a different recent @makefunai post and carrying its own play code.
// This program only validates that list: one to four distinct X status
// addresses, all from a single account, then writes a normalized copy plus a
// deterministic receipt to the output directory. It needs no network.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

type PostsFile = { posts?: unknown };

const parsed = JSON.parse(
  readFileSync(join(botDir, 'POSTS.json'), 'utf8'),
) as PostsFile;

if (!Array.isArray(parsed.posts)) {
  throw new Error('POSTS.json must be {"posts": [...]}');
}

const addresses: string[] = parsed.posts.map((value, index) => {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`posts[${index}] must be a non-empty string`);
  }
  return value.trim();
});

if (addresses.length < 1 || addresses.length > 4) {
  throw new Error(`expected 1..4 posts, got ${addresses.length}`);
}

const statusPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

const accounts = new Set<string>();
const seenIds = new Set<string>();
for (const address of addresses) {
  const match = statusPattern.exec(address);
  if (!match) throw new Error(`not an X status address: ${address}`);
  accounts.add(match[1].toLowerCase());
  if (seenIds.has(match[2])) throw new Error(`duplicate status id ${match[2]}`);
  seenIds.add(match[2]);
}
if (accounts.size !== 1) {
  throw new Error('every quote must come from the same X account');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'POSTS.json'),
  JSON.stringify({ posts: addresses }, null, 2) + '\n',
);

const receipt = [
  'bounty boost-x-daily-20261223-2000',
  `account @${[...accounts][0]}`,
  `posts ${addresses.length}`,
  ...addresses.map((address, i) => `${i + 1} ${address}`),
  '',
].join('\n');
writeFileSync(join(outputDir, 'receipt.txt'), receipt);
console.log(receipt);
