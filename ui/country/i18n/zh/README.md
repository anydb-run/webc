# 国家与地区名称、搜索别名和电话区号

[SelectCountry](https://webc.site/zh/ui/SelectCountry) 和 [InputPhone](https://webc.site/zh/ui/InputPhone) 共用地区代码与本地化名称。调用时传入 [$i18n](https://webc.site/zh/ui/$i18n) 的当前语言 `LANG`。

- `likelyRegion(lang)` 优先取语言标签中的地区，否则用 `Intl.Locale` 推断常用地区。
- `regionNames(lang)` 返回查询函数 `(iso) => [name, alias_li]`。传入两位地区代码，得到本地化名称和搜索别名。别名包括地区代码、当地语言的简称和英文名。
- `countryOptions(lang)` 生成 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 选项，每项为 `[地区代码, 本地化名称, '', 搜索别名列表]`，按地区去重并按当前语言排序，同一地区的多个区号都可以用于搜索。
- `localizedOptions(build)` 返回带缓存的语言选项工厂 `(lang) => options`。同一语言复用冻结后的数组和别名列表，适合 `SelectCountry` 或自定义选择器复用构建结果。
- `dial.js` 默认导出短信区号列表，每行为地区代码和带加号的区号。列表依据[阿里云电话代码](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)与[短信目的地清单](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)整理。国家选择列表还包含[联合国统计司地区表](https://unstats.un.org/unsd/methodology/m49/overview/)中没有独立短信条目的地区。
