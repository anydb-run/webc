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

// መንገድ ሁለት፦ $i18n ጋር በመጠቀም አዲሱን ዝርዝር በቀጥታ ይላካል (ፓነሉ በተከፈተበት ጊዜ ወዲያውኑ ይሠራል)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## መለኪያዎች እና ማውጣት

- በነባሪ `Search(dom, source, pop_dom, onPick)` ይለቀቃል፦ የፍለጋ ቁልፉን እና የአጠቃላይ የቁልፍ ሰሌዳ ማጣቀሻዎችን ያገናኛል፣ `[setList, unmount]` ይመልሳል
- በስም የተገለጸው `searchOpen(pop_dom, source, onPick, onClose)`፦ የፍለጋ ፓነሉን በቀጥታ ያነሳል እና የመዝጊያ ተግባሩን ይመልሳል
- `source`፦ `[name, brief, href?]` ያሉትን የዝርዝር ስብስቦች ወይም `(lang) => list | Promise<list>` የሆኑትን የዳይናሚክ ጭነት ተግባራት ይደግፋል
