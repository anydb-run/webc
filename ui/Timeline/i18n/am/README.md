# የዓመት ምደባ የቀን ካርድ የጊዜ መስመር መርሃ-መሪ

ለብሎግ ጽሑፎች ዝርዝርና ለታሪክ የቅጂዎች ሥሞች የዓመት በመሰረታ የተደራጉ የቀን ካርዶች ዝርዝር፤ በዴስክቶፕ ላይ ላይ ቀጭ የሚያጣብቅ ጎን ሳይደር ሲሆን፣ በጠባብ ስክሪን (`<= 860px`) ወደ ገጽ ስፋት መደበኛ ዝርዝር ይቀንሳል፤ CSR ሪንደሪንግንና SSG ስታቲክ ሃይድሬሽንን ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ብሎግ',
  [['2026', [['የኢንጅን ልቀት', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ፕሮግረሲቭ የስታቲክ DOM ሃይድሬሽን (የጠርዝ ዳውንሎድ ማጣቀሻን መጫን)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## መለኪያዎች እና ማውጫዎች

- በነባሪ የሚያውጣው `Timeline(dom, title, group_li, onPick, extraRender)` ነው፦ `{ setGroups, setActive, setTitle, unmount }` ይመልሳል።
- በስም የሚያውጣው `timelineHydrate(root)` ነው፦ በSSR የተላለፈውን `.TagFilter` ዳውንሎድ ወደ `ui/TagFilter` ያሃይድሬት ያደርጋል፤ በካርዱ `data-tag` መሠረት የማይስማሙ ካርዶችንና ባዶ ዓመቶችን ይደብቃል፣ የማስወገጃ ፋንክሽን ይመልሳል።
