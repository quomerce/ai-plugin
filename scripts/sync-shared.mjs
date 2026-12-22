#!/usr/bin/env node
// Copies the files in shared/ into the skills that use them.
//
// A skill must be self-contained: claude.ai and Cowork upload one skill
// folder at a time, `npx skills` copies one folder, and no host follows a
// link out of a skill. So what several skills need lives once in shared/ and
// is copied here. Edit shared/, never the copies.
//
// Where a copy goes follows its kind: Markdown to references/, the report
// template to assets/, the report builder to scripts/. Markdown copies start
// with a line saying where they come from; the template and the script are
// copied byte for byte, so they still run as they are.
//
//   node scripts/sync-shared.mjs          write the copies
//   node scripts/sync-shared.mjs --check  exit 1 if a copy is out of date

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const check = process.argv.includes('--check');

// Shared files only some skills use. Every other shared file goes to every skill.
const AUDITS = ['navigation-audit', 'product-page-audit', 'purchase-path-audit', 'checkout-audit', 'full-audit'];
const ONLY = {
  'product-page.md': ['product-page-audit', 'purchase-path-audit', 'full-audit'],
  'navigation-areas.md': ['navigation-audit', 'full-audit'],
  'navigation-sql.md': ['navigation-audit', 'full-audit'],
  'checkout-stages.md': ['purchase-path-audit', 'checkout-audit', 'full-audit'],
  'checkout-sql.md': ['purchase-path-audit', 'checkout-audit', 'full-audit'],
  'live-testing.md': AUDITS,
  'report-design.md': AUDITS,
  'report-template.html': AUDITS,
  'build-report.mjs': AUDITS,
};
const FOLDER = { '.md': 'references', '.html': 'assets', '.mjs': 'scripts' };
const banner = (file) =>
  `<!-- Copied from shared/${file} by scripts/sync-shared.mjs. Edit that file, not this one. -->\n\n`;

const shared = readdirSync(join(root, 'shared')).filter((f) => FOLDER[extname(f)]);
const skills = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

let stale = 0;
for (const [file, users] of Object.entries(ONLY)) {
  if (!shared.includes(file)) {
    console.error(`ONLY names shared/${file}, which does not exist`);
    stale++;
  }
  for (const skill of users.filter((s) => !skills.includes(s))) {
    console.error(`ONLY names the skill ${skill}, which does not exist`);
    stale++;
  }
}

for (const skill of skills) {
  for (const file of shared) {
    if (ONLY[file] && !ONLY[file].includes(skill)) continue;
    const dir = join(root, 'skills', skill, FOLDER[extname(file)]);
    const source = readFileSync(join(root, 'shared', file), 'utf8');
    const want = extname(file) === '.md' ? banner(file) + source : source;
    const target = join(dir, file);
    const have = existsSync(target) ? readFileSync(target, 'utf8') : null;
    if (have === want) continue;
    if (check) {
      console.error(`out of date: skills/${skill}/${FOLDER[extname(file)]}/${file} (run node scripts/sync-shared.mjs)`);
      stale++;
    } else {
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      writeFileSync(target, want);
      console.log(`wrote skills/${skill}/${FOLDER[extname(file)]}/${file}`);
    }
  }
}
process.exit(stale ? 1 : 0);
