// 単元「変数」のテンプレート。
// 1テンプレート × params の数だけ問題が生成される（tools/build.mjs）。
//
//   modes   : "shakyo"（写経） / "fill"（穴埋め） / "read"（読み）
//   blanks  : 穴埋めで空欄にする部分。バリエーションごとに順番に使い回す。
//             文字列 = 直前の空欄より後ろで最初に出てくる箇所
//             { t, nth } = コード先頭から数えて nth 番目の箇所
//   answer  : 読みモードの正しい出力（tools/verify.mjs で rustc の実行結果と照合する）

const L = (...lines) => lines.join('\n');
const calc = (x, o, y) => ({ '+': x + y, '-': x - y, '*': x * y, '/': Math.trunc(x / y), '%': x % y })[o];

export default [
  // ---------------------------------------------------------------- let
  {
    key: 'let', tags: ['let'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', v: '5' }, { n: 'age', v: '20' }, { n: 'score', v: '100' }, { n: 'count', v: '0' }],
    prompt: p => `不変の変数 ${p.n} を宣言して ${p.v} を束縛せよ`,
    code: p => `let ${p.n} = ${p.v};`,
    blanks: [['let'], [';'], ['let', ';']],
    explain: 'let で作る変数は最初から不変（イミュータブル）。文の終わりは ; で閉じる',
  },
  // ---------------------------------------------------------------- mut
  {
    key: 'mut', tags: ['let', 'mut'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', v: '5' }, { n: 'hp', v: '100' }, { n: 'total', v: '0' }, { n: 'speed', v: '30' }],
    prompt: p => `あとから変更できる変数 ${p.n} を ${p.v} で宣言せよ`,
    code: p => `let mut ${p.n} = ${p.v};`,
    blanks: [['mut'], ['let', 'mut']],
    explain: 'mut を付けると可変（ミュータブル）になり、あとから値を書き換えられる',
  },
  {
    key: 'mut-assign', tags: ['mut'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', a: '5', b: '10' }, { n: 'hp', a: '100', b: '80' }, { n: 'level', a: '1', b: '2' }],
    prompt: p => `可変の変数 ${p.n} を ${p.a} で宣言し、次の行で ${p.b} を代入し直せ`,
    code: p => L(`let mut ${p.n} = ${p.a};`, `${p.n} = ${p.b};`),
    blanks: [['mut'], [{ t: p => p.n, nth: 2 }], ['let mut']],
    explain: '再代入は「変数名 = 値;」だけ。2行目に let を付けるとシャドーイングという別物になる',
  },
  {
    key: 'compound', tags: ['mut', '複合代入'], modes: ['shakyo', 'fill'],
    params: [
      { n: 'total', a: '0', op: '+=', b: '5', w: 'に 5 を足せ' },
      { n: 'hp', a: '100', op: '-=', b: '30', w: 'から 30 を引け' },
      { n: 'price', a: '200', op: '*=', b: '2', w: 'を 2 倍にせよ' },
    ],
    prompt: p => `可変の変数 ${p.n} を ${p.a} で宣言し、複合代入 ${p.op} で ${p.n} ${p.w}`,
    code: p => L(`let mut ${p.n} = ${p.a};`, `${p.n} ${p.op} ${p.b};`),
    blanks: [[{ t: p => p.op, nth: 1 }], ['mut', { t: p => p.op, nth: 1 }]],
    explain: p => `${p.n} ${p.op} ${p.b}; は ${p.n} = ${p.n} ${p.op[0]} ${p.b}; の省略形。mut が必要`,
  },
  // ---------------------------------------------------------------- シャドーイング
  {
    key: 'shadow', tags: ['let', 'シャドーイング'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', a: '5', op: '+', b: '1' }, { n: 'n', a: '10', op: '*', b: '2' }, { n: 'len', a: '3', op: '-', b: '1' }],
    prompt: p => `${p.n} を ${p.a} で宣言し、同じ名前で let し直して（シャドーイング） ${p.n} ${p.op} ${p.b} の値にせよ`,
    code: p => L(`let ${p.n} = ${p.a};`, `let ${p.n} = ${p.n} ${p.op} ${p.b};`),
    blanks: [[{ t: 'let', nth: 2 }], [{ t: 'let', nth: 2 }, { t: p => p.n, nth: 3 }]],
    explain: 'もう一度 let を書くと、同じ名前の新しい変数で前の変数を覆い隠す。mut は要らない',
  },
  {
    key: 'shadow-type', tags: ['シャドーイング', '型'], modes: ['shakyo', 'fill'],
    params: [{ n: 'spaces', s: '   ' }, { n: 'name', s: 'rust' }, { n: 'text', s: 'hello' }],
    prompt: p => `${p.n} に文字列 "${p.s}" を束縛し、同じ名前でその長さ（.len()）に置き換えよ`,
    code: p => L(`let ${p.n} = "${p.s}";`, `let ${p.n} = ${p.n}.len();`),
    blanks: [[{ t: 'let', nth: 2 }], ['.len()'], [{ t: 'let', nth: 2 }, '.len()']],
    explain: 'シャドーイングなら型を変えて同じ名前を使い回せる（&str → usize）。let mut で同じことをするとエラー',
  },
  {
    key: 'block-shadow', tags: ['シャドーイング', 'スコープ', 'println!'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', a: 5, k: 2 }, { n: 'y', a: 3, k: 10 }, { n: 'z', a: 7, k: 3 }],
    prompt: p => `${p.n} = ${p.a} を宣言し、ブロック { } の中だけ ${p.n} を ${p.k} 倍にシャドーイングして表示、ブロックの外でも ${p.n} を表示せよ`,
    code: p => L(
      `let ${p.n} = ${p.a};`,
      `{`,
      `    let ${p.n} = ${p.n} * ${p.k};`,
      `    println!("{}", ${p.n});`,
      `}`,
      `println!("{}", ${p.n});`,
    ),
    blanks: [[{ t: 'let', nth: 2 }], [{ t: '{', nth: 1 }, { t: '}', nth: 2 }]],
    explain: p => `ブロック内のシャドーイングはブロックを出ると消える。表示は ${p.a * p.k} → ${p.a}`,
  },
  // ---------------------------------------------------------------- 型注釈
  {
    key: 'annot-int', tags: ['型注釈', '整数'], modes: ['shakyo', 'fill'],
    params: [
      { n: 'x', t: 'i32', v: '5', d: '32ビット符号付き整数' },
      { n: 'count', t: 'u32', v: '10', d: '32ビット符号なし整数' },
      { n: 'temp', t: 'i32', v: '-3', d: '32ビット符号付き整数' },
      { n: 'id', t: 'u64', v: '42', d: '64ビット符号なし整数' },
    ],
    prompt: p => `型 ${p.t}（${p.d}）を明示して、変数 ${p.n} を ${p.v} で宣言せよ`,
    code: p => `let ${p.n}: ${p.t} = ${p.v};`,
    blanks: [[{ t: p => p.t, nth: 1 }], [':'], [':', { t: p => p.t, nth: 1 }]],
    explain: '変数名の直後に「: 型」。i は符号付き（マイナス可）、u は符号なし、数字はビット数',
  },
  {
    key: 'annot-float', tags: ['型注釈', '小数'], modes: ['shakyo', 'fill'],
    params: [{ n: 'pi', t: 'f64', v: '3.14' }, { n: 'rate', t: 'f32', v: '0.5' }, { n: 'height', t: 'f64', v: '1.75' }],
    prompt: p => `小数の型 ${p.t} を明示して、変数 ${p.n} を ${p.v} で宣言せよ`,
    code: p => `let ${p.n}: ${p.t} = ${p.v};`,
    blanks: [[{ t: p => p.t, nth: 1 }], [':', { t: p => p.t, nth: 1 }]],
    explain: '小数は f64（標準）と f32。型を書かずに 3.14 と書くと f64 になる',
  },
  {
    key: 'annot-bool-char', tags: ['型注釈', 'bool', 'char'], modes: ['shakyo', 'fill'],
    params: [
      { n: 'is_ok', t: 'bool', v: 'true' },
      { n: 'done', t: 'bool', v: 'false' },
      { n: 'initial', t: 'char', v: "'R'" },
    ],
    prompt: p => p.t === 'bool'
      ? `bool 型を明示して、変数 ${p.n} を ${p.v} で宣言せよ`
      : `char 型を明示して、変数 ${p.n} を1文字 ${p.v} で宣言せよ`,
    code: p => `let ${p.n}: ${p.t} = ${p.v};`,
    blanks: [[{ t: p => p.t, nth: 1 }], [{ t: p => p.v, nth: 1 }]],
    explain: "bool は true / false。char はシングルクォートで1文字（'R'）。ダブルクォートは文字列",
  },
  {
    key: 'mut-annot', tags: ['mut', '型注釈'], modes: ['shakyo', 'fill'],
    params: [{ n: 'count', t: 'u32', v: '0' }, { n: 'balance', t: 'i64', v: '1000' }, { n: 'ratio', t: 'f64', v: '1.0' }],
    prompt: p => `型 ${p.t} を明示した可変の変数 ${p.n} を ${p.v} で宣言せよ`,
    code: p => `let mut ${p.n}: ${p.t} = ${p.v};`,
    blanks: [['mut'], ['mut', ':'], [':', { t: p => p.t, nth: 1 }]],
    explain: '順番は let → mut → 名前 → : 型 → = 値。mut は名前の前、型は名前の後ろ',
  },
  {
    key: 'str', tags: ['型注釈', '&str'], modes: ['shakyo', 'fill'],
    params: [{ n: 'name', s: 'Rust' }, { n: 'greeting', s: 'hello' }, { n: 'lang', s: '日本語' }],
    prompt: p => `文字列スライス型 &str を明示して、${p.n} に "${p.s}" を束縛せよ`,
    code: p => `let ${p.n}: &str = "${p.s}";`,
    blanks: [['&str'], ['&']],
    explain: '"..." で書いた文字列リテラルの型は &str。& を忘れやすい',
  },
  // ---------------------------------------------------------------- const
  {
    key: 'const', tags: ['const'], modes: ['shakyo', 'fill'],
    params: [{ n: 'MAX_POINTS', t: 'u32', v: '100_000' }, { n: 'MAX_HP', t: 'i32', v: '999' }, { n: 'GRAVITY', t: 'f64', v: '9.8' }],
    prompt: p => `型 ${p.t} の定数 ${p.n} を ${p.v} で定義せよ`,
    code: p => `const ${p.n}: ${p.t} = ${p.v};`,
    blanks: [['const'], [{ t: p => p.t, nth: 1 }], ['const', ':']],
    explain: 'const は型注釈が必須。名前は大文字スネークケース。mut は付けられない。100_000 の _ は読みやすさ用',
  },
  {
    key: 'const-use', tags: ['const', 'let'], modes: ['shakyo', 'fill'],
    params: [
      { c: 'LIMIT', v: '10', n: 'x', op: '*', k: '2' },
      { c: 'SECONDS_PER_MINUTE', v: '60', n: 'total', op: '*', k: '3' },
      { c: 'MAX_LEVEL', v: '99', n: 'third', op: '/', k: '3' },
    ],
    prompt: p => `u32 の定数 ${p.c} = ${p.v} を定義し、${p.c} ${p.op} ${p.k} の値で変数 ${p.n} を宣言せよ`,
    code: p => L(`const ${p.c}: u32 = ${p.v};`, `let ${p.n} = ${p.c} ${p.op} ${p.k};`),
    blanks: [['const', 'u32'], ['let']],
    explain: '定数は普通の値と同じように式の中で使える',
  },
  // ---------------------------------------------------------------- その他
  {
    key: 'tuple', tags: ['let', 'タプル'], modes: ['shakyo', 'fill'],
    params: [{ a: 'a', b: 'b', x: '1', y: '2' }, { a: 'x', b: 'y', x: '10', y: '20' }, { a: 'w', b: 'h', x: '640', y: '480' }],
    prompt: p => `タプルの分解で ${p.a} に ${p.x}、${p.b} に ${p.y} を1行でまとめて束縛せよ`,
    code: p => `let (${p.a}, ${p.b}) = (${p.x}, ${p.y});`,
    blanks: [['(', ')'], [',']],
    explain: 'let (a, b) = (1, 2); のように ( ) で囲むと複数の変数を一度に宣言できる（パターンによる分解）',
  },
  {
    key: 'println', tags: ['let', 'println!'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', v: '5' }, { n: 'age', v: '20' }, { n: 'score', v: '88' }],
    prompt: p => `${p.n} を ${p.v} で宣言し、println! の {} を使って「${p.n} = ${p.v}」と表示せよ`,
    code: p => L(`let ${p.n} = ${p.v};`, `println!("${p.n} = {}", ${p.n});`),
    blanks: [['println!'], ['{}'], ['!']],
    explain: 'println! はマクロなので ! が必要。文字列中の {} の位置に、後ろの引数が順番に入る',
  },
  {
    key: 'println-inline', tags: ['let', 'println!'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', v: '5' }, { n: 'hp', v: '100' }, { n: 'name', v: '"Ferris"' }],
    prompt: p => `${p.n} を ${p.v} で宣言し、{${p.n}} のように変数名を直接埋め込んで「${p.n} = ${p.v.replace(/"/g, '')}」と表示せよ`,
    code: p => L(`let ${p.n} = ${p.v};`, `println!("${p.n} = {${p.n}}");`),
    blanks: [[{ t: p => `{${p.n}}`, nth: 1 }], ['println!']],
    explain: '{変数名} と書けば文字列に変数を直接埋め込める。後ろに引数を並べなくてよい',
  },
  {
    key: 'mut-print', tags: ['mut', 'println!'], modes: ['shakyo', 'fill'],
    params: [{ n: 'x', a: '5', b: '6' }, { n: 'count', a: '1', b: '2' }, { n: 'hp', a: '50', b: '40' }],
    prompt: p => `可変の ${p.n} を ${p.a} で宣言して表示し、${p.b} を代入してもう一度表示せよ`,
    code: p => L(
      `let mut ${p.n} = ${p.a};`,
      `println!("{}", ${p.n});`,
      `${p.n} = ${p.b};`,
      `println!("{}", ${p.n});`,
    ),
    blanks: [['mut'], ['mut', { t: p => p.n, nth: 3 }]],
    explain: 'The Book の最初の mut の例。mut がないと 3 行目でコンパイルエラーになる',
  },

  // ================================================================ 読み
  {
    key: 'r-shadow', tags: ['シャドーイング'], modes: ['read'],
    params: [
      { a: 5, o1: '+', b: 1, o2: '*', c: 2 },
      { a: 10, o1: '-', b: 3, o2: '*', c: 3 },
      { a: 4, o1: '*', b: 4, o2: '+', c: 1 },
    ],
    code: p => L(`let x = ${p.a};`, `let x = x ${p.o1} ${p.b};`, `let x = x ${p.o2} ${p.c};`, `println!("{}", x);`),
    answer: p => String(calc(calc(p.a, p.o1, p.b), p.o2, p.c)),
    explain: p => `x は ${p.a} → ${calc(p.a, p.o1, p.b)} → ${calc(calc(p.a, p.o1, p.b), p.o2, p.c)} と、let のたびに新しい x で覆い隠される`,
  },
  {
    key: 'r-block', tags: ['シャドーイング', 'スコープ'], modes: ['read'],
    params: [{ a: 5, k: 2 }, { a: 3, k: 10 }, { a: 7, k: 3 }],
    code: p => L(
      `let x = ${p.a};`,
      `{`,
      `    let x = x * ${p.k};`,
      `    println!("{}", x);`,
      `}`,
      `println!("{}", x);`,
    ),
    answer: p => `${p.a * p.k}\n${p.a}`,
    explain: p => `ブロック内の x は ${p.a * p.k}。ブロックを出るとシャドーイングが終わり、元の x = ${p.a} に戻る`,
  },
  {
    key: 'r-compound', tags: ['mut', '複合代入'], modes: ['read'],
    params: [{ a: 10, b: 5, c: 2, d: 1 }, { a: 3, b: 4, c: 3, d: 1 }, { a: 0, b: 7, c: 2, d: 4 }],
    code: p => L(`let mut a = ${p.a};`, `a += ${p.b};`, `a *= ${p.c};`, `a -= ${p.d};`, `println!("{}", a);`),
    answer: p => String((p.a + p.b) * p.c - p.d),
    explain: p => `${p.a} → ${p.a + p.b} → ${(p.a + p.b) * p.c} → ${(p.a + p.b) * p.c - p.d}`,
  },
  {
    key: 'r-len', tags: ['シャドーイング', '型'], modes: ['read'],
    params: [{ s: 'hello' }, { s: 'rust' }, { s: 'ferris!' }],
    code: p => L(`let s = "${p.s}";`, `let s = s.len();`, `let s = s * 2;`, `println!("{}", s);`),
    answer: p => String(p.s.length * 2),
    explain: p => `"${p.s}" の長さは ${p.s.length}（usize）。それを 2 倍して ${p.s.length * 2}`,
  },
  {
    key: 'r-const', tags: ['const'], modes: ['read'],
    params: [{ n: 3, b: 1 }, { n: 4, b: 2 }, { n: 6, b: 4 }],
    code: p => L(`const N: i32 = ${p.n};`, `let x = N * N + ${p.b};`, `println!("{}", x);`),
    answer: p => String(p.n * p.n + p.b),
    explain: p => `${p.n} * ${p.n} + ${p.b} = ${p.n * p.n + p.b}（掛け算が先）`,
  },
  {
    key: 'r-intdiv', tags: ['整数', '演算'], modes: ['read'],
    params: [{ a: 7, b: 2, op: '/' }, { a: 10, b: 3, op: '%' }, { a: 9, b: 4, op: '/' }],
    code: p => L(`let a = ${p.a};`, `let b = ${p.b};`, `println!("{}", a ${p.op} b);`),
    answer: p => String(calc(p.a, p.op, p.b)),
    explain: '整数どうしの / は小数点以下を切り捨て、% は割り算の余り',
  },
];
