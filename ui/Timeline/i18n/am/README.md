# የዓመት ምደባ የቀን ካርድ የጊዜ መስመር መርሃ-መሪ

ለብሎግ ጽሑፍ ዝርዝርና ለቨርዥን መዝገብ የተፈጠረ በገጹ ላይ የሚጣበቅ የዓመት የጊዜ መስመር መርሃ-መሪ፤ በዴስክቶፕ ላይ ያለ ጥላና ፈሳሽ መነጽር ባለው ካርድ እና `3px double` የተመረጠ ማኅተም ይታያል፤ በሞባይል (`<= 860px`) ግን በራሱ ወደ አግድም የሚጣበቅ የመንሸራተቻ መስመር ይሰበሰባል፣ ከ`Side` ሙሉ አርካይቭ ዳራም ጋር ይጠቀማል፤ CSR ሪንደር እና SSG ስታቲክ ሃይድሬሽንን ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ብሎግ',
  [['2026', [['የኢንጅን ልቀት', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ደረጃ በደረጃ የሚሰራ ስታቲክ DOM ሃይድሬሽን
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## መለኪያዎች እና ማውጫዎች

- የነባሪው ማውጫ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`። `{ setGroups, setActive, setTitle, unmount }`ን ይመልሳል።
- የተሰየመው ማውጫ `timelineHydrate(root, pop_dom, onPick)`። በሞባይል ላይ የተመረጠውን ካርድ በመሃል ያስቀምጣል፣ ለማንቀሳቀሻው ቁልፍም የአርካይቭ ዳራን ያገናኛል፤ የማስወገጃ ፋንክሽንን ይመልሳል።
