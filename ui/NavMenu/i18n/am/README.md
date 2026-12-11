# NavMenu ሪስፖንሲቭ የላይኛው የመሪ ሜኑ

በዴስክቶፕ ላይ የብርጭቆ ካፕሱል ቅርጽ ያላቸውን የመሪ ሊንኮች በአግድም ያሳያል፤ የአሁኑ የተጠናከረ አማራጭ `.A` የሁለት-መስመር ወሰን ማሳያ አለው። የቪዩፖርት ስፋት `<= 700px` ሲሆን በራሱ ወደ ክብ የሃምበርገር ቁልፍ ይጠቅላል፣ በመጫንም `ui/Side` የጎን ድራወር መሪ ይከፈታል። እንዲሁም በቀስታ በሚከናወን ሃይድሬሽን ስታቲክ ሪንደር የሚሠሩ የ HTML `<a>` ሊንኮችን ዝርዝር ይደግፋል።

## አጠቃቀም

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// በክላይንት ሪንደር
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['ዋና ገጽ', '/zh/', true],
    ['መርጃ', '/zh/doc/dev', false],
    ['ክፍሎች', '/zh/ui/', false]
  ],
  document.body
)

// SSG ስታቲክ HTML ቀስ በቀስ ሃይድሬሽን (ለ SEO የቀጥታ የሚወጡትን <a> መለያዎች ይጠብቃል)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## ባህሪያት

- በዴስክቶፕ `.NavList > .NavLink` እና በሞባይል ድራወር `.NavDrawer > .NavLink` ተመሳሳይ ሁኔታን ይጋራሉ።
- የተጠናከረው `.A` ሁኔታ የብርጭቆ ማሳያን እና `3px double` የሁለት-ወሰን ቅርጽን ይጠቀማል።
- በSSG ቅድመ-ሪንደር ቀጥታ ውጤት እና በዌብ ክላይንት ሪንደር ይደግፋል።
