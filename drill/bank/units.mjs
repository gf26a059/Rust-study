// 単元の定義と「手本カード」（例文＋1行解説）。

export const units = [
  {
    id: 'variables',
    prefix: 'var',
    title: '変数',
    summary: 'let / mut / シャドーイング / 型注釈 / const',
    cards: [
      { title: 'let（不変の変数）', code: 'let x = 5;', explain: 'let で変数を作る。デフォルトで不変なので、あとから x = 6; と書くとエラー' },
      { title: 'mut（可変の変数）', code: 'let mut x = 5;\nx = 6;', explain: 'mut を付けると再代入できる。再代入の行には let を付けない' },
      { title: '複合代入', code: 'let mut total = 0;\ntotal += 5;\ntotal *= 2;', explain: '+= -= *= /= %= で「自分に足す」などを短く書ける（mut が必要）' },
      { title: 'シャドーイング', code: 'let x = 5;\nlet x = x + 1;\n\nlet s = "hello";\nlet s = s.len();', explain: '同じ名前で let し直すと新しい変数で覆い隠す。型を変えてもよい' },
      { title: 'ブロックとシャドーイング', code: 'let x = 5;\n{\n    let x = x * 2;\n    println!("{}", x); // 10\n}\nprintln!("{}", x);     // 5', explain: '{ } の中のシャドーイングはブロックを出ると元に戻る' },
      { title: '型注釈', code: 'let a: i32 = -5;\nlet b: u32 = 10;\nlet pi: f64 = 3.14;\nlet ok: bool = true;\nlet c: char = \'R\';\nlet name: &str = "Rust";', explain: '名前の後ろに「: 型」。i=符号付き整数 / u=符号なし / f=小数。char は \' \'、文字列は " "' },
      { title: 'mut と型注釈', code: 'let mut count: u32 = 0;', explain: '順番は let → mut → 名前 → : 型 → = 値' },
      { title: 'const（定数）', code: 'const MAX_POINTS: u32 = 100_000;', explain: '型注釈が必須。名前は大文字スネークケース。mut は付けられない' },
      { title: 'タプルの分解', code: 'let (w, h) = (640, 480);', explain: '( ) で囲むと複数の変数を一度に宣言できる' },
      { title: 'println! で表示', code: 'let x = 5;\nprintln!("x = {}", x);\nprintln!("x = {x}");', explain: 'マクロなので ! が必要。{} に後ろの引数が入る。{x} と直接書いてもよい' },
    ],
  },
  {
    id: 'loops',
    prefix: 'loop',
    title: '繰り返し',
    summary: 'for（.. / ..= / 配列） / while / loop + break / continue',
    cards: [
      { title: 'for と範囲 ..', code: 'for i in 0..5 {\n    println!("{}", i);\n}', explain: '0..5 は 0, 1, 2, 3, 4。終わりの 5 は含まない' },
      { title: 'for と範囲 ..=', code: 'for i in 1..=5 {\n    println!("{}", i);\n}', explain: '1..=5 は 5 を含む。.. との1文字の違いに注意' },
      { title: '配列を回す', code: 'let a = [10, 20, 30];\nfor x in a {\n    println!("{}", x);\n}\nfor x in a.iter() {\n    println!("{}", x);\n}', explain: '添字なしで要素を順に取り出せる。.iter() は参照で回す' },
      { title: 'Vec を参照で回す', code: 'let v = vec![1, 2, 3];\nfor x in &v {\n    println!("{}", x);\n}', explain: '&v で回すとループの後も v を使える' },
      { title: '逆順・とびとび', code: 'for i in (1..4).rev() {\n    println!("{}", i); // 3, 2, 1\n}\nfor i in (0..10).step_by(2) {\n    println!("{}", i); // 0, 2, 4, 6, 8\n}', explain: '範囲にメソッドを付けるときは ( ) で囲む' },
      { title: '番号付きで回す', code: 'let names = ["Alice", "Bob"];\nfor (i, name) in names.iter().enumerate() {\n    println!("{}: {}", i, name);\n}', explain: '.enumerate() で (番号, 要素) のタプルが来る' },
      { title: 'while', code: 'let mut n = 3;\nwhile n != 0 {\n    println!("{}", n);\n    n -= 1;\n}', explain: '条件が true の間くり返す。条件に ( ) は不要' },
      { title: 'loop と break', code: 'let mut count = 0;\nloop {\n    count += 1;\n    if count == 10 {\n        break;\n    }\n}', explain: 'loop は無限ループ。break で抜ける' },
      { title: 'break で値を返す', code: 'let mut counter = 0;\nlet result = loop {\n    counter += 1;\n    if counter == 10 {\n        break counter * 2;\n    }\n};', explain: 'break 値; で loop 全体がその値になる。最後の }; の ; を忘れずに' },
      { title: 'continue', code: 'for i in 0..10 {\n    if i % 2 == 0 {\n        continue;\n    }\n    println!("{}", i);\n}', explain: 'その回の残りを飛ばして次の回へ' },
      { title: 'ラベル付き break', code: "'outer: for i in 0..5 {\n    for j in 0..5 {\n        if i + j == 4 {\n            break 'outer;\n        }\n    }\n}", explain: "'outer: を付けたループまで一気に抜けられる" },
    ],
  },
];

// v0.2 以降の拡張枠（トップに「準備中」として表示する）
export const upcoming = ['条件分岐 if / match', '関数', '所有権の初歩', '文字列と println! の書式'];
