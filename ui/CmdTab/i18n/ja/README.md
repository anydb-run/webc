# マルチソースコマンド切り替えパネル

`Tab`、`Select`、`Code`、`store` を組み合わせた複合コマンド表示パネル。タブタイトル内でのドロップダウンオプションの埋め込み、コマンド出力とのリアルタイム連動、ローカル設定の永続化に対応。

## 接続の要点

各タブは `renderCmd(value)` を実装し、現在の選択肢に対応するコマンド文字列を返す必要があります。ドロップダウンに選択肢がない場合は空のリストを渡します。タブとドロップダウンはそれぞれ独立したストレージキーを使用します。外部パラメータが変更されたら `refresh()` を呼び出してコマンドを再計算し、アンマウント時は `unmount()` を呼び出します。

## 使用例

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'オンライン',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ローカル',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## パラメータと戻り値

- `dom`：格納先のホストノード
- `tab_li`：タブのタプルリスト `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`、ここで `opt_li` は `[[value, label, meta?], ...]` のタプルリスト
- `active_val`：デフォルトでアクティブにするタブのキー値
- `store_key`：オプション。タブ選択状態を永続化するキー名
- 戻り値 `[setLabels, refresh, unmount]`：タブタイトルの動的更新、コマンド内容の強制リフレッシュ、アンマウント・クリーンアップ関数
