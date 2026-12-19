# በራሱ የሚደራጅ የአይኮን ምናባዊ ዝርዝር

`webc add DropGrid` ያስፈጽሙ። ክብ ትሪያንጉላር ቁልፉ የአይኮን ፓነሉን ይከፍታል፤ ለመሣሪያ አሞሌዎችና ለመግቢያ ፑፕአፕ ምቹ ነው። ፓነሉ የምህዋሩን ስፋት፣ የቪዩፖርትን ቀሪ ቦታ እና ረጅሙን መለያ በመመርኮዝ የስርዓተ መስመሮችንና የአምስት ቁጥር ይመርጣል፤ የመጨረሻው ረድፍም በመሃል ይዘረጋል። ቁመቱ በቂ ካልሆነ መራመድ ይቻላል።

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('ተጨማሪ እርምጃዎች', ['መቅዳት', 'መጋራት'])
```

- `DropGrid(dom, item_li, cls?)` የአይኮኖቹን አደራደር በ`dom` ስፋት ይደራጃል። `cls` የሚነቃውን ቁልፍ ስልት ይወስናል፤ መነሻው `BtnC` ነው።
- እያንዳንዱ አባል `[callback, icon_class]` ሲሆን፣ አይኮኑ በ`.CopyIcon > .Ico` ይቀመጣል። `init(title, label_li)` የቁልፉን የስክሪን-ማንበቢያ ስምና የምርጫዎቹን ጽሑፍ በአንድ ጊዜ ያዘምናል፤ ከፈቶ ከተገኘ ፓነልም እንደገና ይለካል።
- የአቅጣጫ ቁልፎች በስርዓተ መስመሮች መካከል ወይም ወደ ግራና ቀኝ ያንቀሳቅሳሉ፤ Enter ለመፈጸም፣ Esc ደግሞ ለመዝጋትና ፎከሱን ወደ ቁልፉ ለመመለስ ያገለግላሉ። ኮምፖነንቱ የ[DropMenu](https://webc.site/zh/ui/DropMenu)ን የመቀመጫና የመዝጊያ አሠራር ዳግም ይጠቀማል። ከማስወገዱ በፊት `unmount()` ያስፈጽሙ።
- ከውጭ በቀጥታ አንዳንድ ቁልፎችን ለማሳየት [DropBar](https://webc.site/zh/ui/DropBar)ን ይጠቀሙ።
