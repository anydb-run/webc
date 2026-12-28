# የብዙ ቋንቋዎች መቀያየሪ ቁልፍ እና የምናባዊ ስክሮል ምርጫ መነሳሻ መስኮት

`@i18n.site/lang` የቋንቋዎችን ዝርዝር በማካተት፣ `Box` እና `Scroll`ን በመጠቀም ያለገልባጥ የቋንቋ መቀየሪያ ልምድ ይሰጣል።

ቁልፉን ከመጫን በኋላ መጀመሪያ `Load` ይታያል፣ ከዚያም የቋንቋዎች ዝርዝርንና የማሽከርከሪያ ክፍሉን ይጫናል። በመጠበቅ ጊዜ መዝጋት ይቻላል፤ ጭነቱ ካልተሳካ በመልእክት መስኮቱ ውስጥ እንደገና መሞከር ይቻላል።

## የማገናኛ ዋና ነጥቦች

የተለየ መተግበሪያ መግቢያ ከ `ui/$i18n/_.js` ወደ ውስጥ አስገብቶ `init(lang_li, from_lang, initial)`ን ይጠራል። `I18n(dom)` በነባሪ የሥራ ጊዜ የቋንቋዎች ዝርዝር ይጠቀማል። `code_li`ን በመጠቆም ወሰን ማግደት ይቻላል። ሲመረጥ ክፍሉ መጀመሪያ `setLang(code)`ን ይጠራል፣ ከዚያም ምርጫዊውን `onPick(code)` ያስፈጽማል፤ ይህም እዚህ አድራሻውን ለማዘመን ተስማሚ ነው።

## የአጠቃቀም ምሳሌ

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## የመሳሪያ መግለጫ

- በነባሪ `I18n(dom, code_li, pop_dom, onPick)`ን ያውጣል፦ የቋንቋ ምልክት ቁልፍን ያስገጥማል እና `unmount()`ን ይመልሳል
- ስም ተዋጽኦ `i18nOpen(pop_dom, code_li, onPick, onClose)` የቋንቋ ምርጫ መስኮቱን በቀጥታ ያሳያል እና የመዝጊያ ተግባሩን ይመልሳል። ለምሳሌ፦ `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`።
