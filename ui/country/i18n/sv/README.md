# Länder- och regionnamn, sökalias och telefonprefix

[SelectCountry](https://webc.site/zh/ui/SelectCountry) och [InputPhone](https://webc.site/zh/ui/InputPhone) delar regionkoder och lokaliserade namn. Vid anrop skickas det aktuella språket `LANG` från [$i18n](https://webc.site/zh/ui/$i18n).

- `likelyRegion(lang)` tar först regionen från språktaggen, annars härleds en vanlig region med `Intl.Locale`.
- `regionNames(lang)` returnerar en hämtfunktion `(iso) => [name, alias_li]`. Skicka med en tvåsiffrig regionkod för att få det lokaliserade namnet och sökalias. Aliasen omfattar regionkoden, förkortningen på det lokala språket samt det engelska namnet.
- `countryOptions(lang)` genererar alternativ för [SelectSearch](https://webc.site/zh/ui/SelectSearch). Varje alternativ är `[regionkod, lokaliserat namn, '', sökaliaslista]`. Alternativ dedupliceras efter region och sorteras enligt det aktuella språket. Flera telefonprefix för samma region kan användas för sökning.
- `localizedOptions(build)` returnerar en cachad factory för språkval `(lang) => options`. För samma språk återanvänds den frysta arrayen och aliaslistan. Passar för att återanvända byggresultat i `SelectCountry` eller anpassade väljare.
- `dial.js` exporterar som standard en lista över SMS-telefonprefix, där varje rad innehåller regionkod och prefix med plustecken. Listan är sammanställd utifrån [Alibabas telefonprefix](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) och [listan över SMS-destinationer](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Länderlistan inkluderar även regioner utan egen SMS-post i [FN:s statistiska avdelnings regionschema](https://unstats.un.org/unsd/methodology/m49/overview/).
