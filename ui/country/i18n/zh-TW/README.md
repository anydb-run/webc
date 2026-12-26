# 國家與地區名稱、搜尋別名與電話區號

[SelectCountry](https://webc.site/zh/ui/SelectCountry) 與 [InputPhone](https://webc.site/zh/ui/InputPhone) 共用地區代碼與在地化名稱。呼叫時傳入 [$i18n](https://webc.site/zh/ui/$i18n) 的目前語言 `LANG`。

- `likelyRegion(lang)` 優先從語言標籤中取得地區，否則使用 `Intl.Locale` 推斷常用地區。
- `regionNames(lang)` 傳回查詢函式 `(iso) => [name, alias_li]`。傳入兩位地區代碼，即可取得在地化名稱與搜尋別名。別名包含地區代碼、當地語言的簡稱與英文名。
- `countryOptions(lang)` 產生 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 選項，每個項目為 `[地區代碼, 在地化名稱, '', 搜尋別名清單]`，並按地區去重、依目前語言排序；同一地區的多個區號都可用於搜尋。
- `localizedOptions(build)` 傳回具備快取的語言選項工廠 `(lang) => options`。相同語言會重複使用已凍結的陣列與別名清單，適合 `SelectCountry` 或自訂選擇器重複使用建置結果。
- `dial.js` 預設匯出簡訊區號清單，每行為地區代碼與帶加號的區號。清單依據[阿里雲電話代碼](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)與[簡訊目的地清單](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)整理而成。國家選擇清單還包含[聯合國統計司地區表](https://unstats.un.org/unsd/methodology/m49/overview/)中沒有獨立簡訊條目的地區。
