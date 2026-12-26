# የታብ መቀያየሪ ክፍል (ለስላሳ የውስጥ ማዕዘኖች እና ጥገኛነት ይደግፋል)

በብዙ መድረኮች ላይ የሚሠራ የመለያ ባር ኮምፖነንት፤ የንጹሕ መራመጃ ለውጥን፣ የተለመደ የመለያ አቀራረብን እና ይዘት ፓነል ያለው ለስላሳ ጥፍር-ጠርዝ ያለው የገጽ መለያ እይታን ይደግፋል።

አጭር የታች ማስመሪያ መለያዎችን ብቻ ሲፈልጉ [TabLine](https://webc.site/zh/ui/TabLine)ን ይጠቀሙ። ሁለቱም የተመረጠ ሁኔታንና የኪቦርድ አሠራሮችን በጋራ ይጋራሉ። የግራና የቀኝ አቅጣጫ ቁልፎች በተደራራቢነት ይቀያይራሉ፣ `Home` እና `End` ደግሞ ወደ መጀመሪያውና ወደ መጨረሻው ይወስዳሉ።

## የማገናኘት ዋና ነጥቦች

እያንዳንዱ አቅርቦት ቢያንስ እሴትና መለያ መኖር አለበት። ለማስተካከል የሚያስፈልግ ይዘት ካለ `renderPanel(panel)` እና `labelRender(button)`ን ያስተላልፉ። `setVal(value)` እሴት ሲለወጥ በነባሪነት `onChange(value)`ን ያነሳሳል፤ የገጽን ብቻ ለማመሳሰል `setVal(value, false)`ን ይጠቀሙ። በሚያስወገዱበት ጊዜ `unmount()`ን ይጠቀሙ።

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
- ስድስተኛው መለኪያ `lazy` በነባሪነት `false` ነው። `true` ከተላለፈ፣ እያንዳንዱ ፓነል ለመጀመሪያ ጊዜ ሲመረጥ ብቻ `renderPanel` ይተገበራል፤ ከወጥቶ እንደገና ሲመለስ ያስገቡትን ይዘት ይጠብቃል። ለአሲንክሮኒስ ጭነት ሲያስፈልግ፣ የፓነል ሪተር በቀጥታ የ[lazyMount](../lazyMount/)ን የማጽዳት ፋንክሽን ሊመልስ ይችላል።
- `[setVal, setLabels, unmount]`ን ይመልሳል፦ የቀጥታ ለውጥ ፋንክሽን፣ በቦታ መሠረት የመለያ ጽሑፍን የሚያዘምን `setLabels([label, ...])` ፋንክሽን እና የማጽዳት ፋንክሽን
