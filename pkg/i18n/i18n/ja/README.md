# @webc.site/i18n

Webと[Lynx](https://lynxjs.org/)にまたがる軽量な多言語ランタイム状態管理およびオンデマンドローダー。

`globalThis[Symbol.for('webc:i18n')]`を介してリアルタイム状態バスを共有し、複数のオンラインインポートコンポーネントや混在ロードインスタンスが現在のタブで言語切り替えをリアルタイムに同期することを保証するとともに、`BroadcastChannel`を介して同一オリジンの他のタブにも同期できます。

## 使用

デモは[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)から：

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['ようこそ', ['こんにちは、', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// 対応言語、初期言語、および非同期言語パックローダーを設定します
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// 言語を切り替えると、対象言語パックを自動的に取得し、アクティブなコンポーネントのコールバックを再実行します
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## インターフェース

### 状態変数

- `LANG`：現在有効な言語コードを読み取り専用でエクスポートします
- `LANG_LI`：設定内の利用可能な全言語リストを読み取り専用でエクスポートします

### langConf

`langConf(opts)` ランタイム設定を初期化または更新し、名前付き設定オブジェクトを受け取ります：

- `lang_li`：利用可能な言語コードの配列
- `lang`：強制指定された初期言語；省略時は`localStorage.L`、`lang_li[0]`の順に読み取り、`'zh'`にフォールバックします
- `from_lang`：フォールバック元の言語コード
- `lang_map`：言語コードから本番言語パックのアドレスへのマッピングオブジェクト
- `base`：本番パックの相対パス接頭辞、デフォルトは`'/'`
- `dev_base`：開発モードでコンポーネントごとに取得するパス接頭辞、デフォルトは`'/_i18n/'`
- `prod_load` / `dev_load`：カスタム非同期ローダー、クロススレッドブリッジやメモリテストに適しています

### langSet

`langSet(code)` 現在の言語を切り替え、ローカルストレージを更新し、`BroadcastChannel('webc:lang')`を介して同一オリジンの他のタブに同期した後、全購読者に通知します。

### onLang

`onLang(fn)` グローバルな言語変更コールバックを登録します；`LANG`が既に初期化されている場合は直ちに1回実行され、アンバインド関数を返します。

### $i18n

コンパイル時のプレースホルダー関数。 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)による書き換えなしに、実行時に直接呼び出すと例外をスローします。

### コンパイル生成物のランタイムインターフェース

以下の関数は、コンパイルプラグインまたは独立コンポーネントバンドラーによって自動生成され、呼び出されます：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：独立エクスポートおよびオンラインURLコンポーネント向けの自己完結型オンデマンドロードバインディング；`langConf`が明示的に呼び出されていない場合、`localStorage.L`、`navigator.language`、`from_lang`から初期言語を順にマッチングし、`new URL(base_rel + lang + '.js', meta_url)`に従って言語パックをロードしてキャッシュします
- `i18nReg(comp_id, apply)`：本番フルパックモードでコンポーネントIDをバインドし、フルパック取得後に`bundle_li[comp_id]`で`apply`を呼び出し、リクエストシーケンス番号によって並行時の順序乱れや上書きを防ぎます
- `i18nDev(comp_key, apply)`：開発モードで`comp_key`に従って単一コンポーネントのエントリを取得し、バージョン番号更新フックを登録します
- `i18nDevDrop(comp_key)`：開発モードでコンポーネントのバージョン番号をインクリメントし、該当コンポーネントのキャッシュをクリアして現在のエントリを直ちに再取得します
- `devUrl(comp_key, code)`：`?v=`キャッシュバスター付き開発パックのリクエストURLを計算します
- `i18nApply(code, bundle_li)`：Lynxのメインスレッドがバックグラウンドから送られたデータを受信した後、本番キャッシュに注入して言語を適用します
- `i18nReset()`：ランタイムキャッシュをリセットし、`BroadcastChannel`を閉じ、購読と設定状態をクリアして、ユニットテストの分離に使用します

### tplBind

`@webc.site/i18n/tpl.js`からインポート：

- `tplBind(entry_li)`：Lynxのコンパクトなフラグメント配列（通常の整数は生のパラメータ補間インデックスを表し、単一要素配列`[idx]`はHTMLエスケープされた補間を表す）を、呼び出し可能な文字列またはクロージャ関数にバインドします。
