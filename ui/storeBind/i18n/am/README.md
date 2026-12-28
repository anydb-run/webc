# የአካባቢ ማከማቻን ከገጸ ሁኔታ ጋር በሁለት አቅጣጫ ማያያዝ

በዳሳሽ ውስጥ ስትሪንጎችን በቁልፍ ስም ያያዙ። localStorageን ለማንበብና ለመጻፍ [store](https://webc.site/zh/ui/store)ን፣ በተመሳሳይ ገጽ ላይ ያሉ ኢንስታንሶችን ለማመሳሰል [rx](https://webc.site/zh/ui/rx)ን፣ እንዲሁም በታብዎች መካከል የstorage ማዳመጫን ለማካፈል [dom](https://webc.site/zh/ui/dom)ን ደግመጠቀሙ።

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` ባዶ ያልሆነ የቁልፍ ስምና የማዘመን ፈንክሽን ይቀበላል። በመጀመሪያ ማያያዣ ጊዜ `apply(value)`ን ወዲያውኑ ይጠራል። መዝገብ ከሌለ ወይም ማከማቻው በመጠቀም ሲያልቻል ባዶ ስትሪንግ ይላካል።
- `save(value)` ግሎስ ማስገባትን እና ለሌሎች በተመሳሳይ ስም የተገናኙ መገናኛዎችን መሳተፍን ይፈጥራል፤ ግን ለጀምሪያው አያመልስም። ተደጋ ዋጋ ሲኖር አያሳውቅም። በተለያዩ ትኣጣሚዎች ውስጥ መቀየር ወይም መቀነስ ሲጠቀሙ ይህን ክፍት እንደገና ይነበባል።
- የተለያዩ ፊልዶች የተለያዩ የቁልፍ ስሞችን ይጠቀማሉ። ማከማቸት በማይገኝበት ጊዜም በአሁኑ ገጽ ላይ የተጣመሩትን ኢንስታንሶች ማመሳሰል ይቻላል።
- `unbind()` ትስስሩን ያስወግዳል እናም በዚህ ጊዜ የተመለሰውን የመጻፍ ፋንክሽን ያጠፋል። ደጋግሞ መጠቀም ይቻላል።
