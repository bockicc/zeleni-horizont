import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', 'server/data']);
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md', '.css', '.html', '.sql', '.env', '.example', '.txt']);
const PATTERNS = [/\[PLACEHOLDER[^\]]*\]/g, /\[POTVRDITI[^\]]*\]/g];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = full.replace(ROOT + '\\', '').replace(ROOT + '/', '');
    if (IGNORE_DIRS.has(entry) || rel.startsWith('server\\uploads') || rel.startsWith('server/uploads')) continue;
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT).filter((f) => TEXT_EXT.has(extname(f)) || f.endsWith('.env.example'));
let total = 0;
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const matches = PATTERNS.flatMap((p) => text.match(p) || []);
  if (matches.length) {
    total += matches.length;
    console.log(`${file.replace(ROOT + '\\', '')}: ${matches.length}`);
    for (const m of [...new Set(matches)]) console.log(`  - ${m}`);
  }
}
if (total === 0) console.log('No unresolved placeholders found.');
else console.log(`\nTotal unresolved markers: ${total}`);
