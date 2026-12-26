# 検索可能な国・地域選択ボックス

リストを展開して直接選択するか、現在の言語名、英語名、2桁の地域コード、または電話国番号を入力して絞り込みます。矢印キーとEnterキーで確定し、Escキーでキャンセルします。入力ボックスにはローカライズされた名称が表示され、コールバックから安定した2桁の地域コードが返されます。

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` はデフォルトで現在のインターフェース言語に基づいて初期地域を推測します。言語を切り替えても、選択済みオプションと入力中の検索語は保持されます。
- `input` はネイティブのテキスト入力欄です。`getVal()` は確定済みの地域コードを返します。`isEditing()` は検索中かどうかを示します。
- `setVal(code, notify = false)` で選択を更新し、デフォルトではコールバックをトリガーしません。`unmount()` でノード、リスナー、言語購読をクリーンアップします。
- このセレクターは [SelectSearch](https://webc.site/zh/ui/SelectSearch) のキーボード操作と仮想スクロールバーを再利用します。[InputPhone](https://webc.site/zh/ui/InputPhone) と [country](https://webc.site/zh/ui/country) データを共有します。1つの地域は1回のみ表示され、国番号を共有する異なる地域はそれぞれ選択可能です。
