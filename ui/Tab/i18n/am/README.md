# የታብ መቀያየሪ ክፍል (ለስላሳ የውስጥ ማዕዘኖች እና ጥገኛነት ይደግፋል)

በብዙ መድረኮች ላይ የሚሠራ የመለያ ባር ኮምፖነንት፤ የንጹሕ መራመጃ ለውጥን፣ የተለመደ የመለያ አቀራረብን እና ይዘት ፓነል ያለው ለስላሳ ጥፍር-ጠርዝ ያለው የገጽ መለያ እይታን ይደግፋል።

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
- `item_li`፦ የመለያ አወቃቀር ሰንጠረዥ `[[val, label, renderPanel?, labelRender?], ...]`፣ `label` ሁልጊዜ ስትሪንግ ሲሆን፣ `labelRender(btn)` ደግሞ በቁልፉ ውስጥ የተለመደ ይዘት ለማስገባት ይጠቅማል
- `active_val`፦ በነባሪ የተመረጠው ነጥብ እሴት
- `onChange(val)`፦ የተመረጠው ነጥብ ሲቀየር የሚጠራ ኮልባክ
- `store_key`፦ አማራጭ የ `localStorage` የዘላቂ መከማቸት ቁልፍ ስም
- `[setVal, setLabels, unmount]`ን ይመልሳል፦ የቀጥታ ለውጥ ፋንክሽን፣ በቦታ መሠረት የመለያ ጽሑፍን የሚያዘምን `setLabels([label, ...])` ፋንክሽን እና የማጽዳት ፋንክሽን
