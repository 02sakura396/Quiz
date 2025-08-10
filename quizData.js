// このファイルのテキストを書き換えるだけで問題や遷移先を変更できます。
// 保存後、ブラウザをリロードしてください。ビルドやサーバは不要です。

window.QUIZ_DATA = {
  // 全問正解したときに遷移するURL（任意）。未指定なら遷移しません。
  successRedirectUrl: 'https://note.com/preview/nf1a0cd13b2ef?prev_access_key=2f947e6a8ded84de385ac6ecf7608df8',

  // 遷移までの待機ミリ秒（任意）
  allCorrectRedirectDelayMs: 1500,

  // 問題配列：text（問題文）、choices（4択の配列）、correctIndex（0-3で正解のインデックス）
  questions: [
    {
      text: '日本の春を代表する花といえば？',
      choices: ['さくら', 'ひまわり', 'コスモス', 'あじさい'],
      correctIndex: 0
    },
    {
      text: '和菓子「桜餅」によく使われる葉は？',
      choices: ['モミジの葉', 'サクラの葉', 'イチョウの葉', 'ツバキの葉'],
      correctIndex: 1
    },
    {
      text: 'お花見の季節は一般的にいつ？',
      choices: ['1月', '3〜4月', '7〜8月', '11月'],
      correctIndex: 1
    },
    {
      text: '桜の名所として有名な公園はどれ？',
      choices: ['上野恩賜公園', '代々木公園', '日比谷公園', '二子玉川公園'],
      correctIndex: 0
    },
    {
      text: '桜の花びらの枚数（もっとも一般的な品種）は？',
      choices: ['3枚', '5枚', '7枚', '10枚'],
      correctIndex: 1
    }
  ]
};

