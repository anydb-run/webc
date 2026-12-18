# NavMenu ሪስፖንሲቭ የላይኛው የመሪ ሜኑ

በዴስክቶፕ ላይ እርስ በርስ የተለየ የብርጭቆ ካፕሱል የመራመጃ ማያያዣዎችን በአግድም ይቀርባል (`Btn` የ`.BtnP`ን ዳግም ይጠቀማል፤ ከቀኝ በኩል ያለው `.BtnC` ጋር ተመሳሳይ ቁመትና ጥራት አለው፣ የአሁኑ አቀራረብ `.A` ደግሞ በውስጥ ወደ ግራ የተጠለቀ ጥላ ይለያዛል)። የቪዩፖርት ስፋት `<= 700px` ሲሆን በራሱ ወደ ክብ የሃምበርገር መጠቅለያ ይጠራቀማል፤ በመጠቅለያው ላይ ሲጫን `ui/Side` የጎን ዳራ መራመጃ ይከፈታል፣ እንዲሁም በደረጃ የሚሆን ሃይድሬሽንና የቋሚ ሪንደሪንግን የሚደግፍ የHTML `<a>` ማያያዣዎች ዝርዝርን ይደግፋል።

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

- በዴስክቶፕ `.NavList > .NavLink.BtnP` እና በሞባይል ዳራው `.NavDrawer > .NavLink` ተመሳሳይ ሁኔታን ይጋራሉ
- በዴስክቶፕ ላይ የማያያዣዎቹ ቅርጽ ሙሉ በሙሉ ከ`.BtnP` የሚመነጭ ሲሆን ተጨማሪ ውጫዊ ማዕከል የለውም፤ የግራ ዳርቻው ከገጹ ይዘት `.PageW` ጋር በአንድ መስመር ላይ ይገናኛል፣ ስለዚህ በአሉታዊ የውጭ ማርጂን ማካካሻ አያስፈልግም
- በSSG ቅድመ-ሪንደር ቀጥታ ውጤት እና በዌብ ክላይንት ሪንደር ይደግፋል።
