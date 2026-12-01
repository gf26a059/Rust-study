// 問題テンプレート（drill/bank/*.mjs）を展開して、rust-drill.html の中の
// <!-- BANK:START --> 〜 <!-- BANK:END --> に JSON として埋め込む。
//
//   node drill/tools/build.mjs           # 埋め込み
//   node drill/tools/build.mjs --check   # 埋め込み済みの内容が最新か確認だけする
//
// HTML 自体は単一ファイルのまま。問題を増やすときはテンプレートを編集してこれを実行する。

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { units, upcoming } from '../bank/units.mjs';
import variables from '../bank/variables.mjs';
import loops from '../bank/loops.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const HTML = join(here, '..', 'rust-drill.html');
const TEMPLATES = { variables, loops };
const READ_PROMPT = 'このコードを実行すると何が表示される？';

const val = (x, p, v) => (typeof x === 'function' ? x(p, v) : x);
const isWord = c => /[A-Za-z0-9_]/.test(c);

// code の中で t の出現位置（識別子の途中にはマッチさせない）を from 以降から探す
function find(code, t, from) {
  for (let i = code.indexOf(t, from); i >= 0; i = code.indexOf(t, i + 1)) {
    const okL = !isWord(t[0]) || i === 0 || !isWord(code[i - 1]);
    const end = i + t.length;
    const okR = !isWord(t[t.length - 1]) || end >= code.length || !isWord(code[end]);
    if (okL && okR) return i;
  }
  return -1;
}

// blanks の指定から ⟦ ⟧ で空欄を囲んだ穴埋め用コードを作る
export function markBlanks(code, specs, p, v) {
  const marks = [];
  let pos = 0;
  for (const sp of specs) {
    let t, i;
    if (typeof sp === 'string') {
      t = sp;
      i = find(code, t, pos);
    } else {
      t = val(sp.t, p, v);
      i = -1;
      for (let k = 0, from = 0; k < sp.nth; k++) {
        i = find(code, t, from);
        if (i < 0) break;
        from = i + 1;
      }
    }
    if (i < 0) throw new Error(`空欄 "${t}" がコードに見つかりません:\n${code}`);
    marks.push([i, i + t.length]);
    pos = i + t.length;
  }
  marks.sort((a, b) => a[0] - b[0]);
  let out = '';
  let last = 0;
  for (const [s, e] of marks) {
    if (s < last) throw new Error(`空欄が重なっています:\n${code}`);
    out += code.slice(last, s) + '⟦' + code.slice(s, e) + '⟧';
    last = e;
  }
  return out + code.slice(last);
}

export function expand() {
  const questions = [];
  for (const unit of units) {
    for (const t of TEMPLATES[unit.id]) {
      t.params.forEach((p, v) => {
        const q = {
          id: `${unit.prefix}-${t.key}-${v + 1}`,
          unit: unit.id,
          mode: t.modes,
          prompt: t.prompt ? val(t.prompt, p, v) : READ_PROMPT,
          code: val(t.code, p, v),
          explain: val(t.explain, p, v),
          tags: t.tags,
        };
        if (t.modes.includes('fill')) {
          const specs = t.blanks[v % t.blanks.length];
          q.fill = markBlanks(q.code, specs, p, v);
        }
        if (t.modes.includes('read')) q.answer = val(t.answer, p, v);
        questions.push(q);
      });
    }
  }
  const ids = new Set();
  for (const q of questions) {
    if (ids.has(q.id)) throw new Error(`id が重複しています: ${q.id}`);
    ids.add(q.id);
    if (q.fill && q.fill.replace(/[⟦⟧]/g, '') !== q.code) throw new Error(`fill と code が一致しません: ${q.id}`);
  }
  return { questions, meta: { units: units.map(({ prefix, ...u }) => u), upcoming } };
}

// </script> で途切れないように < をエスケープした JSON
const json = x => JSON.stringify(x).replace(/</g, '\\u003c');

function inject(html, bank) {
  const block = [
    '<!-- BANK:START (tools/build.mjs が生成。直接編集しない) -->',
    `<script type="application/json" id="units-data">${json(bank.meta)}</script>`,
    `<script type="application/json" id="bank-data">${json(bank.questions)}</script>`,
    '<!-- BANK:END -->',
  ].join('\n');
  const re = /<!-- BANK:START[\s\S]*?<!-- BANK:END -->/;
  if (!re.test(html)) throw new Error('rust-drill.html に BANK マーカーがありません');
  return html.replace(re, () => block);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const bank = expand();
  const html = readFileSync(HTML, 'utf8');
  const next = inject(html, bank);
  const count = (unit, mode) => bank.questions.filter(q => q.unit === unit && q.mode.includes(mode)).length;
  const summary = units
    .map(u => `${u.title}: 写経 ${count(u.id, 'shakyo')} / 穴埋め ${count(u.id, 'fill')} / 読み ${count(u.id, 'read')}`)
    .join('\n');
  if (process.argv.includes('--check')) {
    if (next !== html) {
      console.error('rust-drill.html の問題データが古いです。node drill/tools/build.mjs を実行してください。');
      process.exit(1);
    }
    console.log('OK: 問題データは最新です。\n' + summary);
  } else {
    writeFileSync(HTML, next);
    console.log(`${bank.questions.length} 問を埋め込みました。\n${summary}`);
  }
}
