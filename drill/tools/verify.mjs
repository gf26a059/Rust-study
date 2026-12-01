// rust-drill.html に埋め込まれた全問題を本物の rustc で検証する。
//   - すべてのコードがコンパイルできる（警告もエラー扱い。未使用系の警告だけ許可）
//   - 読みモードの answer が実際の実行結果と一致する
//
//   node drill/tools/verify.mjs
//
// アプリ自体はコンパイラを使わないので、問題バンクの正しさはここで保証する。

import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(process.argv[2] || join(here, '..', 'rust-drill.html'), 'utf8');
const m = html.match(/<script type="application\/json" id="bank-data">([\s\S]*?)<\/script>/);
if (!m) throw new Error('bank-data が見つかりません');
const questions = JSON.parse(m[1]);

// 1問 = 1関数にして1ファイルにまとめ、コンパイルは1回で済ませる
const lines = ['#![allow(unused)]', ''];
const where = []; // [開始行, 終了行, id]
questions.forEach((q, i) => {
  const start = lines.length + 1;
  lines.push(`// ${q.id}`, `fn q${i}() {`);
  for (const l of q.code.split('\n')) lines.push('    ' + l);
  lines.push('}', '');
  where.push([start, lines.length, q.id]);
});
lines.push('fn main() {', '    let n: usize = std::env::args().nth(1).unwrap().parse().unwrap();', '    match n {');
questions.forEach((_, i) => lines.push(`        ${i} => q${i}(),`));
lines.push('        _ => unreachable!(),', '    }', '}');

const dir = mkdtempSync(join(tmpdir(), 'rust-drill-'));
const src = join(dir, 'bank.rs');
const bin = join(dir, 'bank');
writeFileSync(src, lines.join('\n'));

let failed = 0;
try {
  execFileSync('rustc', ['--edition', '2024', '-D', 'warnings', '-o', bin, src], { stdio: 'pipe' });
} catch (e) {
  const err = e.stderr.toString();
  // エラー位置の行番号から問題 id を特定して表示する
  const hit = new Set();
  for (const [, ln] of err.matchAll(/bank\.rs:(\d+):/g)) {
    const w = where.find(([s, e2]) => +ln >= s && +ln < e2);
    if (w) hit.add(w[2]);
  }
  console.error(err);
  console.error('コンパイルに失敗した問題: ' + [...hit].join(', '));
  rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}

const norm = s => s.split('\n').map(l => l.trim()).filter(Boolean).join('\n');
let reads = 0;
questions.forEach((q, i) => {
  if (!q.mode.includes('read')) return;
  reads++;
  const out = execFileSync(bin, [String(i)], { timeout: 5000 }).toString();
  if (norm(out) !== norm(q.answer)) {
    failed++;
    console.error(`✗ ${q.id}: answer が実行結果と違います\n  期待: ${JSON.stringify(q.answer)}\n  実際: ${JSON.stringify(out)}`);
  }
});
rmSync(dir, { recursive: true, force: true });

if (failed) process.exit(1);
console.log(`OK: ${questions.length} 問すべてコンパイル成功、読みモード ${reads} 問の答えが実行結果と一致。`);
