# የታብ መቀያየሪ ክፍል (ለስላሳ የውስጥ ማዕዘኖች እና ጥገኛነት ይደግፋል)

ማለቀፊያ የታብ ባር ክፍል፤ ጽሩይ የመሄጃ መቀያየር፣ በፋንክሽን የሚቀያሹ ታቦች እና ይዘት ፓነሎችን ያካተተ ለስላሳ የውስጥ ማዕዘን የታብ እይታ ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## መለኪያዎች እና የመመለሻ እሴቶች

- `dom`：የሆስት ኖድን መያያዝ
- `item_li`፦ የመለያ አወቃቀር ማዕበል `[[val, label, renderPanel?], ...]`፣ ከእነዚህ ውስጥ `label` ስትሪንግ ወይም ፋንክሽን ሊሆን ይችላል
- `active_val`፦ በነባሪ የተመረጠው ነጥብ እሴት
- `onChange(val)`፦ የተመረጠው ነጥብ ሲቀየር የሚጠራ ኮልባክ
- `store_key`፦ አማራጭ የ `localStorage` የዘላቂ መከማቸት ቁልፍ ስም
- `[setVal, setLabels, unmount]`ን ይመልሳል፦ የእንቅስቃሴ ለውጥ ፈንክሽን፣ የመለያ ጽሑፍን በቦታው የሚያዘምን ፈንክሽን እና የማጽዳት ፈንክሽን
