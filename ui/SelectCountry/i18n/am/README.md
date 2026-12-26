# ሊፈለጉ የሚችሉ አገራት ወይም ክልሎች የመምረጫ ሳጥን

ዝርዝሩን ከፍታ በቀጥታ ይምረጡ፤ ወይም የአሁኑን ቋንቋ ስም፣ የእንግሊዝኛ ስም፣ የሁለት ፊደል የክልል ኮድ ወይም የስልክ ኮድ በመግባት ማጣራት ይችላሉ። የአቅጣጫ ቁልፎችንና Enterን በመጠቀም ያረጋግጡ፤ Escን በመጠቀም ይሰረዙ። የመግቢያ ሳጥኑ የአካባቢያዊ ስሙን ያሳያል፤ የመመለሻው ደግሞ የሚረጋገጥ የሁለት ፊደል የክልል ኮድን ይመልሳል።

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` በነባሪነት የመነሻውን ክልል ከአሁኑ የመገናኛ ቋንቋ ይገምታል። ቋንቋ ሲቀየር ምርጫዎቹንና በመግቢያ ላይ ላለው ፍለጋ የተጻፈውን ቃል ይጠብቃል።
- `input` የቀዳሚ የመግቢያ ሳጥን ነው። `getVal()` የተረጋገጠውን የክልል ኮድ ይመልሳል። `isEditing()` ምርጫ ለመፈለግ በመግቢያ ላይ እየተሰራ መሆኑን ያመለክታል።
- `setVal(code, notify = false)` ምርጫውን ያዘምናል፤ በነባሪነት የመመለሻውን አይነሳም። `unmount()` ኖዶቹን፣ ተከታዮቹንና የቋንቋ ምዝገባዎቹን ያጽዳል።
- የምርጫው [SelectSearch](https://webc.site/zh/ui/SelectSearch) የኪቦርድ መስተጋብርንና ምናባዊ የማሸከሚያ አሞሌን ደግሞ ይጠቀማል። ከ [InputPhone](https://webc.site/zh/ui/InputPhone) ጋር የ [country](https://webc.site/zh/ui/country) መረጃን በጋራ ይጠቀማል። እያንዳንዱ ክልል አንድ ጊዜ ብቻ ይታያል፤ የስልክ ኮዳቸውን የሚያጋሩ የተለያዩ ክልሎችን ግን በተናጠል መምረጥ ይቻላል።
