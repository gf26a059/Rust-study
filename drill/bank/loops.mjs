// 単元「繰り返し」のテンプレート。書式は variables.mjs の先頭コメントを参照。

const L = (...lines) => lines.join('\n');
const range = (a, r, b) => {
  const out = [];
  for (let i = a; r === '..=' ? i <= b : i < b; i++) out.push(i);
  return out;
};
const sum = xs => xs.reduce((s, x) => s + x, 0);

export default [
  // ---------------------------------------------------------------- for と範囲
  {
    key: 'for-range', tags: ['for', '範囲'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', a: 0, b: 5 }, { i: 'n', a: 1, b: 10 }, { i: 'k', a: 0, b: 3 }],
    prompt: p => `for と範囲 ${p.a}..${p.b} で、${p.i} を ${p.a} から ${p.b - 1} まで1行ずつ表示せよ（${p.b} は含まない）`,
    code: p => L(`for ${p.i} in ${p.a}..${p.b} {`, `    println!("{}", ${p.i});`, `}`),
    blanks: [['in'], ['..'], ['for', 'in']],
    explain: p => `${p.a}..${p.b} は「${p.a} 以上 ${p.b} 未満」。終わりの ${p.b} は含まない`,
  },
  {
    key: 'for-incl', tags: ['for', '範囲', '..='], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', a: 1, b: 5 }, { i: 'day', a: 1, b: 7 }, { i: 'n', a: 0, b: 10 }],
    prompt: p => `for と範囲で、${p.i} を ${p.a} から ${p.b} まで（${p.b} も含めて）1行ずつ表示せよ`,
    code: p => L(`for ${p.i} in ${p.a}..=${p.b} {`, `    println!("{}", ${p.i});`, `}`),
    blanks: [['..='], ['in', '..=']],
    explain: p => `${p.a}..=${p.b} は ${p.b} を含む。..= と .. は1文字違いで結果が変わる`,
  },
  {
    key: 'for-array', tags: ['for', '配列'], modes: ['shakyo', 'fill'],
    params: [
      { arr: 'a', x: 'x', vals: '10, 20, 30' },
      { arr: 'scores', x: 's', vals: '80, 95, 70' },
      { arr: 'primes', x: 'p', vals: '2, 3, 5, 7' },
    ],
    prompt: p => `配列 ${p.arr} = [${p.vals}] を作り、for で要素 ${p.x} を1つずつ表示せよ`,
    code: p => L(`let ${p.arr} = [${p.vals}];`, `for ${p.x} in ${p.arr} {`, `    println!("{}", ${p.x});`, `}`),
    blanks: [['in'], ['[', ']'], [{ t: 'for', nth: 1 }, { t: p => p.arr, nth: 2 }]],
    explain: 'for 要素 in 配列 で、添字を使わずに要素を先頭から順に取り出せる',
  },
  {
    key: 'for-iter', tags: ['for', '配列', 'iter'], modes: ['shakyo', 'fill'],
    params: [
      { arr: 'names', x: 'name', vals: '"Alice", "Bob"' },
      { arr: 'nums', x: 'n', vals: '1, 2, 3' },
      { arr: 'temps', x: 't', vals: '-2, 5, 11' },
    ],
    prompt: p => `配列 ${p.arr} = [${p.vals}] を作り、.iter() を使った for で要素 ${p.x} を表示せよ`,
    code: p => L(`let ${p.arr} = [${p.vals}];`, `for ${p.x} in ${p.arr}.iter() {`, `    println!("{}", ${p.x});`, `}`),
    blanks: [['.iter()'], ['in', '.iter()']],
    explain: '.iter() は要素への参照を順に返す。ループの後も配列をそのまま使える',
  },
  {
    key: 'vec-ref', tags: ['for', 'Vec', '参照'], modes: ['shakyo', 'fill'],
    params: [
      { v: 'v', x: 'x', vals: '1, 2, 3' },
      { v: 'items', x: 'item', vals: '10, 20' },
      { v: 'words', x: 'w', vals: '"a", "b", "c"' },
    ],
    prompt: p => `vec! で ${p.v} = [${p.vals}] を作り、&${p.v} を for で回して ${p.x} を表示せよ`,
    code: p => L(`let ${p.v} = vec![${p.vals}];`, `for ${p.x} in &${p.v} {`, `    println!("{}", ${p.x});`, `}`),
    blanks: [['vec!'], ['&']],
    explain: p => `&${p.v} で借りて回すとループ後も ${p.v} を使える。${p.v} のまま回すとムーブされて使えなくなる`,
  },
  {
    key: 'for-rev', tags: ['for', '範囲', 'rev'], modes: ['shakyo', 'fill'],
    params: [{ i: 'number', a: 1, b: 4 }, { i: 'i', a: 0, b: 10 }, { i: 'n', a: 1, b: 6 }],
    prompt: p => `(${p.a}..${p.b}).rev() で ${p.b - 1} から ${p.a} まで逆順に「数字!」と表示し、最後に LIFTOFF!!! と表示せよ`,
    code: p => L(
      `for ${p.i} in (${p.a}..${p.b}).rev() {`,
      `    println!("{}!", ${p.i});`,
      `}`,
      `println!("LIFTOFF!!!");`,
    ),
    blanks: [['.rev()'], ['(', ')']],
    explain: '.rev() で逆順になる。範囲にメソッドを付けるときは (a..b) と丸括弧で囲む',
  },
  {
    key: 'step-by', tags: ['for', '範囲', 'step_by'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', n: 10, s: 2 }, { i: 'n', n: 100, s: 25 }, { i: 'x', n: 30, s: 5 }],
    prompt: p => `(0..${p.n}).step_by(${p.s}) で 0 から ${p.s} 刻みに ${p.i} を表示せよ`,
    code: p => L(`for ${p.i} in (0..${p.n}).step_by(${p.s}) {`, `    println!("{}", ${p.i});`, `}`),
    blanks: [['step_by'], ['.step_by(', ')']],
    explain: p => `.step_by(${p.s}) で ${p.s} 個おきに取り出す。0..${p.n} なので ${p.n} は含まない`,
  },
  {
    key: 'for-sum', tags: ['for', 'mut', '合計'], modes: ['shakyo', 'fill'],
    params: [{ s: 'sum', i: 'i', n: 10 }, { s: 'total', i: 'n', n: 100 }, { s: 'acc', i: 'k', n: 5 }],
    prompt: p => `可変の ${p.s} を 0 で用意し、for と 1..=${p.n} で 1〜${p.n} の合計を ${p.s} に足し込め`,
    code: p => L(`let mut ${p.s} = 0;`, `for ${p.i} in 1..=${p.n} {`, `    ${p.s} += ${p.i};`, `}`),
    blanks: [['mut'], ['..=', '+='], ['mut', 'in']],
    explain: p => `ループの外で mut の変数を用意し、中で += する定番の形。結果は ${sum(range(1, '..=', p.n))}`,
  },
  {
    key: 'for-count-if', tags: ['for', 'if', '%'], modes: ['shakyo', 'fill'],
    params: [{ c: 'count', i: 'i', n: 20, m: 3 }, { c: 'evens', i: 'n', n: 10, m: 2 }, { c: 'hits', i: 'x', n: 50, m: 7 }],
    prompt: p => `1..=${p.n} を for で回し、${p.m} の倍数の個数を ${p.c} に数えよ`,
    code: p => L(
      `let mut ${p.c} = 0;`,
      `for ${p.i} in 1..=${p.n} {`,
      `    if ${p.i} % ${p.m} == 0 {`,
      `        ${p.c} += 1;`,
      `    }`,
      `}`,
    ),
    blanks: [['%', '=='], ['if'], ['mut', '+=']],
    explain: p => `${p.i} % ${p.m} == 0 は「${p.m} で割り切れる」。if の条件にも ( ) は不要`,
  },
  {
    key: 'for-continue', tags: ['for', 'continue'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', n: 10, m: 2 }, { i: 'n', n: 15, m: 3 }, { i: 'x', n: 20, m: 5 }],
    prompt: p => `0..${p.n} を for で回し、${p.m} の倍数のときは continue で飛ばして、それ以外を表示せよ`,
    code: p => L(
      `for ${p.i} in 0..${p.n} {`,
      `    if ${p.i} % ${p.m} == 0 {`,
      `        continue;`,
      `    }`,
      `    println!("{}", ${p.i});`,
      `}`,
    ),
    blanks: [['continue'], ['if', 'continue']],
    explain: 'continue はその回の残りを飛ばして次の回へ進む。ループ自体は終わらない',
  },
  {
    key: 'for-underscore', tags: ['for', '_'], modes: ['shakyo', 'fill'],
    params: [{ n: 3, msg: 'hello' }, { n: 5, msg: 'Rust!' }, { n: 2, msg: 'again' }],
    prompt: p => `ループ変数を使わない for で、"${p.msg}" を ${p.n} 回表示せよ`,
    code: p => L(`for _ in 0..${p.n} {`, `    println!("${p.msg}");`, `}`),
    blanks: [['_'], ['_', '..']],
    explain: 'ループ変数を使わないときは _ にする。未使用の警告も出ない',
  },
  {
    key: 'chars', tags: ['for', '文字列', 'chars'], modes: ['shakyo', 'fill'],
    params: [{ c: 'c', s: 'abc' }, { c: 'ch', s: 'Rust' }, { c: 'letter', s: 'ferris' }],
    prompt: p => `"${p.s}".chars() を for で回し、1文字ずつ ${p.c} として表示せよ`,
    code: p => L(`for ${p.c} in "${p.s}".chars() {`, `    println!("{}", ${p.c});`, `}`),
    blanks: [['.chars()'], ['in', '.chars()']],
    explain: '.chars() で文字列を1文字ずつ char として取り出せる',
  },
  {
    key: 'enumerate', tags: ['for', 'enumerate', 'タプル'], modes: ['shakyo', 'fill'],
    params: [
      { arr: 'names', i: 'i', x: 'name', vals: '"Alice", "Bob"' },
      { arr: 'fruits', i: 'idx', x: 'fruit', vals: '"apple", "banana", "cherry"' },
      { arr: 'scores', i: 'n', x: 'score', vals: '90, 85' },
    ],
    prompt: p => `配列 ${p.arr} を .iter().enumerate() で回し、「番号: 要素」の形で表示せよ（番号は ${p.i}、要素は ${p.x}）`,
    code: p => L(
      `let ${p.arr} = [${p.vals}];`,
      `for (${p.i}, ${p.x}) in ${p.arr}.iter().enumerate() {`,
      `    println!("{}: {}", ${p.i}, ${p.x});`,
      `}`,
    ),
    blanks: [['.enumerate()'], [{ t: '(', nth: 1 }, { t: ')', nth: 1 }], ['.iter()', '.enumerate()']],
    explain: '.iter().enumerate() は (番号, 要素) のタプルを返すので、for (i, x) in で受け取る',
  },
  {
    key: 'nested', tags: ['for', '入れ子'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', j: 'j', a: 3, b: 3 }, { i: 'x', j: 'y', a: 9, b: 9 }, { i: 'row', j: 'col', a: 2, b: 5 }],
    prompt: p => `for を入れ子にして、${p.i} = 1..=${p.a}、${p.j} = 1..=${p.b} の掛け算を「${p.i} x ${p.j} = 積」の形で表示せよ`,
    code: p => L(
      `for ${p.i} in 1..=${p.a} {`,
      `    for ${p.j} in 1..=${p.b} {`,
      `        println!("{} x {} = {}", ${p.i}, ${p.j}, ${p.i} * ${p.j});`,
      `    }`,
      `}`,
    ),
    blanks: [[{ t: 'for', nth: 2 }], [{ t: '..=', nth: 2 }]],
    explain: p => `内側のループが一周（${p.b} 回）してから外側が1つ進む。全部で ${p.a * p.b} 行`,
  },
  // ---------------------------------------------------------------- while
  {
    key: 'while-countdown', tags: ['while', 'mut'], modes: ['shakyo', 'fill'],
    params: [{ n: 'number', a: 3 }, { n: 'count', a: 5 }, { n: 'n', a: 10 }],
    prompt: p => `可変の ${p.n} = ${p.a} から、while で 0 になるまで表示しながら 1 ずつ減らせ`,
    code: p => L(
      `let mut ${p.n} = ${p.a};`,
      `while ${p.n} != 0 {`,
      `    println!("{}", ${p.n});`,
      `    ${p.n} -= 1;`,
      `}`,
    ),
    blanks: [['while'], ['!='], ['mut', '-=']],
    explain: 'while 条件 { } は条件が true の間くり返す。条件に ( ) は不要',
  },
  {
    key: 'while-lt', tags: ['while', 'mut'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', n: 5, s: 1 }, { i: 'x', n: 100, s: 10 }, { i: 'pos', n: 20, s: 3 }],
    prompt: p => `可変の ${p.i} を 0 で用意し、while で ${p.i} < ${p.n} の間 ${p.i} を ${p.s} ずつ増やせ`,
    code: p => L(`let mut ${p.i} = 0;`, `while ${p.i} < ${p.n} {`, `    ${p.i} += ${p.s};`, `}`),
    blanks: [['while', '<'], ['+='], ['mut', 'while']],
    explain: 'ループ内でカウンタを更新し忘れると無限ループになるので注意',
  },
  {
    key: 'while-index', tags: ['while', '配列', 'len'], modes: ['shakyo', 'fill'],
    params: [
      { a: 'a', idx: 'index', vals: '10, 20, 30' },
      { a: 'nums', idx: 'i', vals: '1, 2, 3, 4' },
      { a: 'data', idx: 'j', vals: '7, 8' },
    ],
    prompt: p => `配列 ${p.a} = [${p.vals}] を、添字 ${p.idx} と while と .len() で先頭から表示せよ`,
    code: p => L(
      `let ${p.a} = [${p.vals}];`,
      `let mut ${p.idx} = 0;`,
      `while ${p.idx} < ${p.a}.len() {`,
      `    println!("{}", ${p.a}[${p.idx}]);`,
      `    ${p.idx} += 1;`,
      `}`,
    ),
    blanks: [['.len()'], [{ t: '[', nth: 2 }, { t: ']', nth: 2 }], ['<', '+=']],
    explain: '添字は 0 〜 len()-1。範囲外を読むとパニックになるので、配列は for で回すほうが安全',
  },
  {
    key: 'while-fact', tags: ['while', 'mut', '階乗'], modes: ['shakyo', 'fill'],
    params: [{ n: 'n', a: 5, f: 'fact' }, { n: 'k', a: 4, f: 'product' }, { n: 'i', a: 6, f: 'result' }],
    prompt: p => `while で ${p.a} の階乗（${p.a}×…×1）を ${p.f} に求めよ（${p.n} を ${p.a} から 1 ずつ減らす）`,
    code: p => L(
      `let mut ${p.n} = ${p.a};`,
      `let mut ${p.f} = 1;`,
      `while ${p.n} > 0 {`,
      `    ${p.f} *= ${p.n};`,
      `    ${p.n} -= 1;`,
      `}`,
    ),
    blanks: [['*=', '-='], ['while', '>'], [{ t: 'mut', nth: 2 }]],
    explain: p => `掛け算の初期値は 1（0 だと全部 0 になる）。${p.a}! = ${range(1, '..=', p.a).reduce((x, y) => x * y, 1)}`,
  },
  {
    key: 'while-continue', tags: ['while', 'continue'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', n: 10, m: 2 }, { i: 'n', n: 9, m: 3 }, { i: 'k', n: 12, m: 4 }],
    prompt: p => `while で ${p.i} を 1〜${p.n} まで進め、${p.m} の倍数は continue で飛ばして表示せよ（増やすのは continue より前）`,
    code: p => L(
      `let mut ${p.i} = 0;`,
      `while ${p.i} < ${p.n} {`,
      `    ${p.i} += 1;`,
      `    if ${p.i} % ${p.m} == 0 {`,
      `        continue;`,
      `    }`,
      `    println!("{}", ${p.i});`,
      `}`,
    ),
    blanks: [['continue'], ['+=', 'continue']],
    explain: 'while で continue するときは、カウンタの更新を continue より前に置く。後ろだと無限ループ',
  },
  // ---------------------------------------------------------------- loop
  {
    key: 'loop-break', tags: ['loop', 'break'], modes: ['shakyo', 'fill'],
    params: [{ c: 'count', n: 10 }, { c: 'tries', n: 3 }, { c: 'steps', n: 5 }],
    prompt: p => `loop で ${p.c} を 1 ずつ増やし、${p.n} になったら break で抜けよ`,
    code: p => L(
      `let mut ${p.c} = 0;`,
      `loop {`,
      `    ${p.c} += 1;`,
      `    if ${p.c} == ${p.n} {`,
      `        break;`,
      `    }`,
      `}`,
    ),
    blanks: [['loop'], ['break'], ['loop', '==']],
    explain: 'loop は条件なしの無限ループ。break を書かないと永遠に止まらない',
  },
  {
    key: 'loop-value', tags: ['loop', 'break', '式'], modes: ['shakyo', 'fill'],
    params: [{ c: 'counter', r: 'result', n: 10, k: 2 }, { c: 'n', r: 'found', n: 7, k: 3 }, { c: 'i', r: 'answer', n: 4, k: 10 }],
    prompt: p => `loop で ${p.c} を増やし、${p.n} になったら break で ${p.c} * ${p.k} を返して ${p.r} に入れよ`,
    code: p => L(
      `let mut ${p.c} = 0;`,
      `let ${p.r} = loop {`,
      `    ${p.c} += 1;`,
      `    if ${p.c} == ${p.n} {`,
      `        break ${p.c} * ${p.k};`,
      `    }`,
      `};`,
    ),
    blanks: [['break'], [{ t: '};', nth: 1 }], [{ t: 'loop', nth: 1 }, 'break']],
    explain: p => `break 値; で loop 全体がその値になる（${p.r} = ${p.n * p.k}）。let ... = loop { }; の最後の ; を忘れずに`,
  },
  {
    key: 'label', tags: ['loop', 'break', 'ラベル'], modes: ['shakyo', 'fill'],
    params: [{ i: 'i', j: 'j', n: 5, t: 4 }, { i: 'x', j: 'y', n: 10, t: 7 }, { i: 'a', j: 'b', n: 3, t: 2 }],
    prompt: p => `外側の for に 'outer ラベルを付け、${p.i} + ${p.j} == ${p.t} になったら break 'outer; で二重ループを一気に抜けよ`,
    code: p => L(
      `'outer: for ${p.i} in 0..${p.n} {`,
      `    for ${p.j} in 0..${p.n} {`,
      `        if ${p.i} + ${p.j} == ${p.t} {`,
      `            break 'outer;`,
      `        }`,
      `    }`,
      `}`,
    ),
    blanks: [[{ t: "'outer:", nth: 1 }], [{ t: "'outer;", nth: 1 }], [{ t: "'outer:", nth: 1 }, { t: "'outer;", nth: 1 }]],
    explain: "'名前: をループに付けると break '名前; でそのループまで抜けられる。ただの break は内側だけ",
  },

  // ================================================================ 読み
  {
    key: 'r-sum', tags: ['for', '範囲'], modes: ['read'],
    params: [{ a: 1, r: '..', b: 5 }, { a: 1, r: '..=', b: 5 }, { a: 0, r: '..=', b: 10 }],
    code: p => L(`let mut s = 0;`, `for i in ${p.a}${p.r}${p.b} {`, `    s += i;`, `}`, `println!("{}", s);`),
    answer: p => String(sum(range(p.a, p.r, p.b))),
    explain: p => `${p.a}${p.r}${p.b} は ${range(p.a, p.r, p.b).join(', ')}。合計 ${sum(range(p.a, p.r, p.b))}`,
  },
  {
    key: 'r-count', tags: ['for', '範囲'], modes: ['read'],
    params: [{ a: 0, r: '..', b: 10 }, { a: 3, r: '..=', b: 7 }, { a: 5, r: '..', b: 5 }],
    code: p => L(`let mut c = 0;`, `for _ in ${p.a}${p.r}${p.b} {`, `    c += 1;`, `}`, `println!("{}", c);`),
    answer: p => String(range(p.a, p.r, p.b).length),
    explain: p => range(p.a, p.r, p.b).length === 0
      ? `${p.a}..${p.b} は空の範囲なので 1 回も回らない`
      : `${p.a}${p.r}${p.b} は ${range(p.a, p.r, p.b).join(', ')} の ${range(p.a, p.r, p.b).length} 個`,
  },
  {
    key: 'r-rev', tags: ['for', 'rev'], modes: ['read'],
    params: [{ a: 1, b: 4 }, { a: 0, b: 3 }, { a: 5, b: 8 }],
    code: p => L(`for i in (${p.a}..${p.b}).rev() {`, `    println!("{}", i);`, `}`),
    answer: p => range(p.a, '..', p.b).reverse().join('\n'),
    explain: p => `(${p.a}..${p.b}) は ${p.b - 1} までなので、逆順だと ${p.b - 1} から始まる`,
  },
  {
    key: 'r-continue', tags: ['for', 'continue'], modes: ['read'],
    params: [{ n: 6, m: 2 }, { n: 7, m: 3 }, { n: 5, m: 5 }],
    code: p => L(
      `for i in 1..=${p.n} {`,
      `    if i % ${p.m} == 0 {`,
      `        continue;`,
      `    }`,
      `    println!("{}", i);`,
      `}`,
    ),
    answer: p => range(1, '..=', p.n).filter(i => i % p.m !== 0).join('\n'),
    explain: p => `${p.m} の倍数（${range(1, '..=', p.n).filter(i => i % p.m === 0).join(', ')}）だけ飛ばされる`,
  },
  {
    key: 'r-break', tags: ['for', 'break'], modes: ['read'],
    params: [{ n: 10, k: 4 }, { n: 10, k: 0 }, { n: 5, k: 7 }],
    code: p => L(
      `let mut last = 0;`,
      `for i in 0..${p.n} {`,
      `    if i == ${p.k} {`,
      `        break;`,
      `    }`,
      `    last = i;`,
      `}`,
      `println!("{}", last);`,
    ),
    answer: p => String(p.k >= p.n ? p.n - 1 : Math.max(0, p.k - 1)),
    explain: p => p.k >= p.n
      ? `i は ${p.n - 1} までしか行かないので break されず、最後まで回って last = ${p.n - 1}`
      : p.k === 0
        ? 'i == 0 で即 break。last = i; は一度も実行されず初期値 0 のまま'
        : `i == ${p.k} で break するので、最後に代入されたのは ${p.k - 1}`,
  },
  {
    key: 'r-while', tags: ['while'], modes: ['read'],
    params: [{ a: 3, d: 1 }, { a: 10, d: 4 }, { a: 5, d: 2 }],
    code: p => L(`let mut n = ${p.a};`, `while n > 0 {`, `    println!("{}", n);`, `    n -= ${p.d};`, `}`),
    answer: p => {
      const out = [];
      for (let n = p.a; n > 0; n -= p.d) out.push(n);
      return out.join('\n');
    },
    explain: p => `表示してから ${p.d} 引く。n > 0 でなくなった時点で止まる`,
  },
  {
    key: 'r-loop-value', tags: ['loop', 'break'], modes: ['read'],
    params: [{ s: 1, lim: 5 }, { s: 3, lim: 10 }, { s: 4, lim: 4 }],
    code: p => L(
      `let mut c = 0;`,
      `let r = loop {`,
      `    c += ${p.s};`,
      `    if c >= ${p.lim} {`,
      `        break c * 2;`,
      `    }`,
      `};`,
      `println!("{}", r);`,
    ),
    answer: p => String(Math.ceil(p.lim / p.s) * p.s * 2),
    explain: p => `c は ${p.s} ずつ増えて ${Math.ceil(p.lim / p.s) * p.s} で初めて ${p.lim} 以上になる。その 2 倍が r`,
  },
  {
    key: 'r-nested', tags: ['for', '入れ子'], modes: ['read'],
    params: [
      { a: 3, inner: '0..i + 1', ans: 6, ex: 'i = 0, 1, 2 のとき内側は 1, 2, 3 回。合計 6' },
      { a: 5, inner: '0..i', ans: 10, ex: 'i = 0〜4 のとき内側は 0, 1, 2, 3, 4 回。合計 10' },
      { a: 3, inner: 'i..5', ans: 12, ex: 'i = 0, 1, 2 のとき内側は 5, 4, 3 回。合計 12' },
    ],
    code: p => L(
      `let mut c = 0;`,
      `for i in 0..${p.a} {`,
      `    for _ in ${p.inner} {`,
      `        c += 1;`,
      `    }`,
      `}`,
      `println!("{}", c);`,
    ),
    answer: p => String(p.ans),
    explain: p => p.ex,
  },
  {
    key: 'r-label', tags: ['loop', 'ラベル'], modes: ['read'],
    params: [{ n: 3, t: 3 }, { n: 4, t: 2 }, { n: 2, t: 5 }],
    code: p => L(
      `let mut c = 0;`,
      `'outer: for i in 0..${p.n} {`,
      `    for j in 0..${p.n} {`,
      `        if i + j == ${p.t} {`,
      `            break 'outer;`,
      `        }`,
      `        c += 1;`,
      `    }`,
      `}`,
      `println!("{}", c);`,
    ),
    answer: p => {
      let c = 0;
      outer: for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) { if (i + j === p.t) break outer; c++; }
      return String(c);
    },
    explain: p => `i + j が初めて ${p.t} になった瞬間に両方のループを抜ける。そこまでに c += 1 が実行された回数を数える`,
  },
];
