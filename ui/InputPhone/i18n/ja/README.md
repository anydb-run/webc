# 国または地域の市外局番で検索可能な電話番号入力ボックス

[SelectSearch](https://webc.site/zh/ui/SelectSearch) を使用して、市外局番、現在言語での地域名、英語名、または2桁の地域コードで絞り込みます。上下キーで選択、Enterキーで確定、Escキーでキャンセルします。電話番号欄に「+」付きの全番号を貼り付けることも可能です。

```js
const phone = InputPhone(form)
phone.init('電話番号')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('電話番号', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` の3番目の引数で地域と市外局番を指定します。初期値には国内番号または「+」で始まる全番号を設定できます。全番号は最長の市外局番に基づいて分割されます。
- `init(label, hint?)` は電話番号のラベルとヒントをその場で更新します。インターフェース言語を切り替えた場合、地域名はブラウザの `Intl.DisplayNames` によって更新されます。
- `input` は国内番号の入力ボックスです。市外局番を切り替えると、この入力ボックスの `input` イベントもトリガーされます。
- `number()` は「+」記号と市外局番を含む番号文字列を返します。スペース、括弧、ハイフンは削除され、先頭のゼロは保持されます。市外局番が無効、国内番号が空、非数字文字が含まれる、または合計が15桁を超える場合は空の文字列を返します。各地域の番号規則はビジネス側で検証してください。
- `selection()` は地域コードと市外局番で構成されるオプション識別子を返します（例: `CA+1`）。再マウント時にこの値を渡すことで、市外局番を共有する地域を区別できます。
- `preference()` は選択済みの地域識別子を返します。自動推定の場合は空の文字列を返します。再マウント時にこの値を渡すことで、自動マッチングの動作を保持できます。
- `unmount()` はドロップダウンを閉じ、ストレージのバインドを解除し、ノード、リスナー、言語サブスクリプションを削除します。

## デフォルトの市外局番とローカル記憶

初期番号と地域が指定されていない場合、同名のレコードが優先的に読み込まれます。レコードがない場合は、[$i18n](https://webc.site/zh/ui/$i18n) の現在言語 `LANG` を使用し、[country](https://webc.site/zh/ui/country) を通じてよく使われる地域を推定します。例えば `zh` の場合は +86、`zh-TW` の場合は +886、`ja` の場合は +81 が選択されます。地域がSMSリストに含まれない場合は +86 が使用されます。編集されていない空の入力ボックスのみ、言語切り替えに伴ってデフォルトの市外局番が変更されます。

デフォルトではローカルストレージの読み書きは行いません。`setName('checkout')` を呼び出すと、入力ボックスの `name` が `checkout` になり、[storeBind](https://webc.site/zh/ui/storeBind) を介して `webc:phone:checkout` に直近の入力内容（地域、市外局番、国内番号）が記録されます。同名のインスタンスは同一ページ内および同一オリジンのタブ間で同期されます。受取人や連絡先など独立したフィールドには、異なる名前を使用してください。

番号をクリアしても市外局番は保持されます。`setName('')` を呼び出すと同期が停止し、現在の値と既存のレコードが保持されます。番号はプレーンテキストでブラウザに保存されるため、共有デバイスで使用する場合は注意が必要です。

## 市外局番のソース

市外局番は[Alibaba Cloud 国際電話番号コード](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)に基づいてまとめられ、[SMS送信先リスト](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)に基づき[オランダ領カリブ海の市外局番 +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)が追加されています。リストはローカルに保存されますが、実際に送信可能な範囲はSMSサービスの開通状況によります。
