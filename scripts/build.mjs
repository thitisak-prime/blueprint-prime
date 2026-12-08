// รวม features/*/feature.md และ problems/*.md เป็น viewer/data.js สำหรับหน้าแสดงผล
// ใช้: node scripts/build.mjs   (Node.js 18+, ไม่ต้องติดตั้ง package)
// เพิ่ม --dist เพื่อรวมไฟล์เว็บไว้ที่ dist/ สำหรับ deploy (เช่น Vercel)
import { readdir, readFile, writeFile, stat, cp, rm } from 'node:fs/promises';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const featuresDir = join(root, 'features');
const SIDES = ['fe', 'be', 'x'];
const STATUSES = ['open', 'wip', 'done'];
const warnings = [];

// แยก frontmatter (key: value, array แบบ [a, b]) กับเนื้อหา
function parse(text, file) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) { warnings.push(`${file}: ไม่มี frontmatter (--- ... ---)`); return { meta: {}, body: text }; }
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    meta[kv[1]] = v;
  }
  return { meta, body: m[2] };
}

// แยกหัวข้อ ## เป็น { "อาการ": "...", ... }
function sections(body) {
  const out = {};
  let key = null;
  for (const line of body.split('\n')) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) { key = h[1].trim(); out[key] = ''; continue; }
    if (key && !line.startsWith('>')) out[key] += line + '\n';
  }
  for (const k in out) out[k] = out[k].trim();
  return out;
}

const exists = p => stat(p).then(() => true, () => false);
const list = v => (Array.isArray(v) ? v : v ? [v] : []);

const features = [];
for (const id of (await readdir(featuresDir)).sort()) {
  const dir = join(featuresDir, id);
  if (!(await stat(dir)).isDirectory()) continue;
  const fFile = join(dir, 'feature.md');
  if (!(await exists(fFile))) { warnings.push(`features/${id}: ไม่มี feature.md`); continue; }
  const { meta, body } = parse(await readFile(fFile, 'utf8'), `features/${id}/feature.md`);
  const problems = [];
  const pDir = join(dir, 'problems');
  if (await exists(pDir)) {
    for (const name of (await readdir(pDir)).filter(n => n.endsWith('.md')).sort()) {
      const rel = `features/${id}/problems/${name}`;
      const p = parse(await readFile(join(pDir, name), 'utf8'), rel);
      const side = SIDES.includes(p.meta.side) ? p.meta.side : (warnings.push(`${rel}: side ต้องเป็น fe, be หรือ x`), 'x');
      const status = STATUSES.includes(p.meta.status) ? p.meta.status : (warnings.push(`${rel}: status ต้องเป็น open, wip หรือ done`), 'open');
      let wireframe = p.meta.wireframe || '';
      if (wireframe && !(await exists(join(dir, 'wireframes', wireframe)))) {
        warnings.push(`${rel}: ไม่พบ wireframes/${wireframe}`);
        wireframe = '';
      }
      problems.push({
        id: basename(name, '.md'),
        title: p.meta.title || basename(name, '.md'),
        side, status,
        repos: list(p.meta.repos),
        files: list(p.meta.files),
        date: p.meta.date || '',
        wireframe: wireframe ? `../features/${id}/wireframes/${wireframe}` : '',
        sections: sections(p.body),
        path: rel,
      });
    }
  }
  problems.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  features.push({
    id,
    name: meta.name || id,
    module: meta.module || '',
    repos: list(meta.repos),
    order: Number(meta.order) || 999,
    desc: body.trim(),
    problems,
  });
}
features.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

const data = { builtAt: new Date().toISOString(), features };
await writeFile(join(root, 'viewer', 'data.js'), `// สร้างโดย scripts/build.mjs ห้ามแก้ไฟล์นี้เอง\nwindow.BLUEPRINT = ${JSON.stringify(data, null, 2)};\n`);

const count = features.reduce((n, f) => n + f.problems.length, 0);
console.log(`สร้าง viewer/data.js แล้ว: ${features.length} feature, ${count} ปัญหา`);
for (const w of warnings) console.warn('คำเตือน: ' + w);

if (process.argv.includes('--dist')) {
  const dist = join(root, 'dist');
  await rm(dist, { recursive: true, force: true });
  for (const d of ['viewer', 'features', 'wireframes']) await cp(join(root, d), join(dist, d), { recursive: true });
  await writeFile(join(dist, 'index.html'), '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=viewer/"><a href="viewer/">Blueprint</a>\n');
  console.log('รวมไฟล์เว็บไว้ที่ dist/ แล้ว');
}
