import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const db = JSON.parse(readFileSync('server/db.json', 'utf8'));
const dir = 'public/api/v1';
mkdirSync(dir, { recursive: true });
for (const [key, value] of Object.entries(db)) writeFileSync(`${dir}/${key}.json`, JSON.stringify(value));
console.log(`Exported ${Object.keys(db).length} collections to ${dir}`);
