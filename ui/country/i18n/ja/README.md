# 国・地域名、検索用別名、電話番号の国番号

[SelectCountry](https://webc.site/zh/ui/SelectCountry) と [InputPhone](https://webc.site/zh/ui/InputPhone) は地域コードとローカライズ名を共有します。呼び出し時には [$i18n](https://webc.site/zh/ui/$i18n) の現在の言語 `LANG` を渡してください。

- `likelyRegion(lang)` はまず言語タグに含まれる地域を取得し、見つからない場合は `Intl.Locale` を用いて一般的な地域を推定します。
- `regionNames(lang)` はクエリ関数 `(iso) => [name, alias_li]` を返します。2文字の地域コードを渡すと、ローカライズ名と検索用別名が得られます。別名には地域コード、現地言語の略称、英語名が含まれます。
- `countryOptions(lang)` は [SelectSearch](https://webc.site/zh/ui/SelectSearch) のオプションを生成します。各項目は `[地域コード, ローカライズ名, '', 検索用別名リスト]` の形式で、地域ごとに重複を排除し、現在の言語でソートされます。同一地域の複数の国番号も検索に利用できます。
- `localizedOptions(build)` はキャッシュ付きの言語オプションファクトリ `(lang) => options` を返します。同じ言語では凍結済みの配列と別名リストを再利用するため、`SelectCountry` やカスタムセレクターで構築結果を再利用する際に適しています。
- `dial.js` は SMS の国番号リストをデフォルトエクスポートします。各行は地域コードと「+」付きの国番号で構成されています。このリストは[アリババクラウドの電話番号コード](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)と[中国国外宛 SMS 送信先リスト](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)に基づいて作成されています。国選択リストには、[国連統計部地域分類表](https://unstats.un.org/unsd/methodology/m49/overview/)に独立した SMS 項目がない地域も含まれています。
