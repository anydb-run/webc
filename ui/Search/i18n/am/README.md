# የግሎባል ትእዛዝ ፓነል ማጥሪያ ክፍል

ክብ የሆነ የማጥራት ቁልፍ ከሚነሳ የማጣሪያ ፓነል ጋር፣ `/` እና `Cmd+K` የቁልፍ ሰሌዳ ማጣቀሻዎችን ይደግፋል፣ ቋንቋ ሲቀየር የፍለጋውን የመረጃ ምንጭ ያለገደብ ያዘምናል፣ በቁልፍ ሰሌዳ ከላይና ከታች ለመምረጥ ይችላል፣ እንዲሁም በሞባይል ላይ የሚታየውን ሶፍት ቁልፍ ሰሌዳ በራሱ ያስተካክላል።

## የአጠቃቀም ምሳሌ

```js
// መንገድ አንድ፦ (lang) => የዝርዝር ጭነት አሠራርን በመላክ፣ ቋንቋ ሲቀየር መረጃውን ያለገደብ ያዘምናል
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// ሁለተኛው ዘዴ፦ $i18n ጋር በመተባበር አዲሱን የጫን ፋንክሽን በአክቲቭ ሁኔታ መላክ (ፓነሉ በተከፈተበት ጊዜ ወዲያውኑ ይሠራል)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## መለኪያዎች እና ማውጣት

- በነባሪ የሚወጣው `Search(dom, source, pop_dom, onPick)` ነው፦ የፍለጋ ቁልፍን እና የግሎባል ቁልፍ ሰሌዳ ማሟያዎችን ያገናኛል፣ `[setList, unmount]` ይመልሳል፣ `setList(nextSource)` እንዲሁ የጫን ፋንክሽንን ይቀበላል
- በስም የሚወጣው `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` ነው፦ የፍለጋ ፓነሉን በቀጥታ ያስነሳል እና የመዝጊያ ፋንክሽንን ይመልሳል
- `source(lang)`፦ `[name, brief, href?]` ዝርዝር ወይም Promise የሚመልስ የጫን ፋንክሽን ነው፤ ቋንቋ ሲቀየር በራሱ እንደገና ይጠራል
